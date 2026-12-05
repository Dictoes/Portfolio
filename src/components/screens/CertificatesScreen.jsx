import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import certificates from "../../data/certificates.json";
import { assetUrl } from "../../utils/assetUrl.js";

const FILTERS = [
  { key: "ALL", label: "ALL SEALS" },
  { key: "IBM SkillsBuild", label: "IBM" },
  { key: "Kaggle", label: "KAGGLE" },
  { key: "CodeChum", label: "CODECHUM" },
  { key: "Academic", label: "ACADEMIC" },
];

function CertificateLightbox({ cert, onClose, onStep }) {
  useEffect(() => {
    function handleKeydown(event) {
      if (event.key === "Escape") {
        event.stopPropagation();
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.stopPropagation();
        event.preventDefault();
        onStep(-1);
      } else if (event.key === "ArrowRight") {
        event.stopPropagation();
        event.preventDefault();
        onStep(1);
      }
    }
    window.addEventListener("keydown", handleKeydown, true);
    return () => window.removeEventListener("keydown", handleKeydown, true);
  }, [onClose, onStep]);

  return (
    <div
      className="rpg-cert-lightbox-backdrop"
      role="presentation"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <article
        className="rpg-cert-lightbox rpg-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-lightbox-title"
      >
        <button
          type="button"
          className="project-detail__close"
          aria-label="Close certificate inspection"
          onClick={onClose}
        >
          ×
        </button>

        <div className="rpg-cert-lightbox__head">
          <p className="rpg-eyebrow">
            SEAL #{cert.sealNumber} &nbsp;&middot;&nbsp; {cert.issuer.toUpperCase()} &nbsp;&middot;&nbsp; {cert.issuedDate.toUpperCase()}
          </p>
          <h3 id="cert-lightbox-title">{cert.title}</h3>
        </div>

        <div className="rpg-cert-lightbox__frame">
          <img src={assetUrl(cert.image)} alt={`${cert.title} certificate`} />
        </div>

        <div className="rpg-cert-lightbox__foot">
          <div className="rpg-cert-lightbox__nav">
            <button type="button" className="pixel-btn" onClick={() => onStep(-1)}>
              ← PREV SEAL
            </button>
            <button type="button" className="pixel-btn" onClick={() => onStep(1)}>
              NEXT SEAL →
            </button>
          </div>
          <div className="rpg-cert-lightbox__links">
            {cert.verifyUrl && (
              <a
                className="rpg-gold-btn"
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {cert.verifyActionLabel || "VERIFY CREDENTIAL ↗"}
              </a>
            )}
            <a
              className={`rpg-gold-btn${cert.verifyUrl ? " rpg-gold-btn--ghost" : ""}`}
              href={assetUrl(cert.pdf || cert.image)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cert.pdf ? "OPEN PDF ↗" : "OPEN IMAGE ↗"}
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function CertificatesScreen() {
  const { currentScreen, reduceMotion, settingsOpen, playSound, focusedCertId, clearFocusedCertId } = useApp();
  const [filter, setFilter] = useState("ALL");
  const [selectedId, setSelectedId] = useState(certificates[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const pedestalRef = useRef(null);

  const issuerCounts = useMemo(() => {
    const ibm = certificates.filter((c) => c.issuer === "IBM SkillsBuild").length;
    const kaggle = certificates.filter((c) => c.issuer === "Kaggle").length;
    const codechum = certificates.filter((c) => c.issuer === "CodeChum").length;
    const academic = certificates.filter((c) => c.filterGroup === "Academic").length;
    return { total: certificates.length, ibm, kaggle, codechum, academic };
  }, []);

  const visibleCerts = useMemo(() => {
    if (filter === "ALL") return certificates;
    if (filter === "Academic") return certificates.filter((c) => c.filterGroup === "Academic");
    return certificates.filter((c) => c.issuer === filter);
  }, [filter]);

  const activeIndex = useMemo(() => {
    const idx = visibleCerts.findIndex((c) => c.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [visibleCerts, selectedId]);

  const activeCert = visibleCerts[activeIndex] || visibleCerts[0] || certificates[0];

  useEffect(() => {
    if (!focusedCertId) return;
    setFilter("ALL");
    setSelectedId(focusedCertId);
    clearFocusedCertId();
  }, [focusedCertId, clearFocusedCertId]);

  useEffect(() => {
    if (!visibleCerts.some((c) => c.id === selectedId) && visibleCerts[0]) {
      setSelectedId(visibleCerts[0].id);
    }
  }, [visibleCerts, selectedId]);

  useEffect(() => {
    if (reduceMotion && pedestalRef.current) {
      pedestalRef.current.style.setProperty("--rx", "0deg");
      pedestalRef.current.style.setProperty("--ry", "0deg");
      pedestalRef.current.style.setProperty("--gx", "50%");
      pedestalRef.current.style.setProperty("--gy", "38%");
    }
  }, [reduceMotion, activeCert.id]);

  function selectCert(cert) {
    playSound("select");
    setSelectedId(cert.id);
  }

  function stepCert(dir) {
    if (!visibleCerts.length) return;
    playSound("select");
    const nextIdx = (activeIndex + dir + visibleCerts.length) % visibleCerts.length;
    setSelectedId(visibleCerts[nextIdx].id);
  }

  function cycleFilter(dir) {
    playSound("click");
    const idx = FILTERS.findIndex((f) => f.key === filter);
    const next = FILTERS[(idx + dir + FILTERS.length) % FILTERS.length];
    setFilter(next.key);
  }

  useEffect(() => {
    function handleKeydown(event) {
      if (currentScreen !== "certificates" || settingsOpen || lightboxOpen) return;
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if (isTyping) return;

      const lower = event.key.toLowerCase();
      if (lower === "z") {
        cycleFilter(-1);
      } else if (lower === "c") {
        cycleFilter(1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepCert(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepCert(-1);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        stepCert(3);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        stepCert(-3);
      }
    }

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  });

  function handlePedestalMove(event) {
    if (reduceMotion || !pedestalRef.current) return;
    const rect = pedestalRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rx = ((0.5 - py) * 9).toFixed(2);
    const ry = ((px - 0.5) * 11).toFixed(2);
    pedestalRef.current.style.setProperty("--rx", `${rx}deg`);
    pedestalRef.current.style.setProperty("--ry", `${ry}deg`);
    pedestalRef.current.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    pedestalRef.current.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  }

  function handlePedestalLeave() {
    if (!pedestalRef.current) return;
    pedestalRef.current.style.setProperty("--rx", "0deg");
    pedestalRef.current.style.setProperty("--ry", "0deg");
    pedestalRef.current.style.setProperty("--gx", "50%");
    pedestalRef.current.style.setProperty("--gy", "38%");
  }

  function getCountForFilter(key) {
    if (key === "ALL") return issuerCounts.total;
    if (key === "IBM SkillsBuild") return issuerCounts.ibm;
    if (key === "Kaggle") return issuerCounts.kaggle;
    if (key === "Academic") return issuerCounts.academic;
    return issuerCounts.codechum;
  }

  return (
    <div className="rpg-page-wrap">
      {/* Sub-navigation: Issuer Filters */}
      <div className="rpg-subnav" role="tablist" aria-label="Certificate issuer filter">
        <button
          type="button"
          className="rpg-keycap-btn rpg-keycap-btn--sm"
          title="Previous issuer (Z)"
          aria-label="Previous issuer filter"
          onClick={() => cycleFilter(-1)}
        >
          Z
        </button>

        {FILTERS.map((item, idx) => {
          const isActive = filter === item.key;
          return (
            <span className="rpg-subnav__entry" key={item.key}>
              {idx > 0 && <span className="rpg-topnav__sep" aria-hidden="true">◆</span>}
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`rpg-subtab${isActive ? " is-active" : ""}`}
                onMouseEnter={() => playSound("hover")}
                onClick={() => {
                  playSound("click");
                  setFilter(item.key);
                }}
              >
                {item.label} ({getCountForFilter(item.key)})
              </button>
            </span>
          );
        })}

        <button
          type="button"
          className="rpg-keycap-btn rpg-keycap-btn--sm"
          title="Next issuer (C)"
          aria-label="Next issuer filter"
          onClick={() => cycleFilter(1)}
        >
          C
        </button>
      </div>

      {/* Main Open-Canvas 2-Column Seal Archive */}
      <div className="rpg-certs-layout">
        {/* LEFT SHOWCASE: 3D Tilting Certificate Relic + Lore Briefing */}
        <section className="rpg-cert-showcase" aria-live="polite">
          <div className="rpg-cert-pedestal-wrap">
            <button
              ref={pedestalRef}
              type="button"
              className="rpg-cert-pedestal"
              data-accent={activeCert.accent}
              aria-label={`Inspect full ${activeCert.title} certificate`}
              onPointerMove={handlePedestalMove}
              onPointerLeave={handlePedestalLeave}
              onMouseEnter={() => playSound("hover")}
              onClick={() => {
                playSound("select");
                setLightboxOpen(true);
              }}
            >
              <div className="rpg-cert-pedestal__card">
                <img
                  src={assetUrl(activeCert.image)}
                  alt={`${activeCert.title} issued by ${activeCert.issuer}`}
                  className="rpg-cert-pedestal__img"
                />
                <span className="rpg-cert-pedestal__foil" aria-hidden="true"></span>
                <span className="rpg-cert-pedestal__corner rpg-cert-pedestal__corner--tl" aria-hidden="true"></span>
                <span className="rpg-cert-pedestal__corner rpg-cert-pedestal__corner--tr" aria-hidden="true"></span>
                <span className="rpg-cert-pedestal__corner rpg-cert-pedestal__corner--bl" aria-hidden="true"></span>
                <span className="rpg-cert-pedestal__corner rpg-cert-pedestal__corner--br" aria-hidden="true"></span>
                <span className="rpg-cert-pedestal__inspect">CLICK TO INSPECT</span>
              </div>
            </button>
          </div>

          <div className="rpg-cert-briefing">
            <div className="rpg-cert-meta-row">
              <p className="rpg-eyebrow">
                SEAL #{activeCert.sealNumber} &nbsp;&middot;&nbsp; {activeCert.rarity} &nbsp;&middot;&nbsp; {activeCert.issuedDate.toUpperCase()}
              </p>
              <span className="rpg-cert-verified-pill" data-accent={activeCert.accent}>
                ✓ {activeCert.verifyLabel || "VERIFIED SEAL"}
              </span>
            </div>
            <h2 className="rpg-hero-title rpg-cert-title">{activeCert.title}</h2>
            <p className="rpg-cert-issuer">
              ISSUED BY <strong>{activeCert.issuer.toUpperCase()}</strong> &nbsp;&middot;&nbsp; RECIPIENT: <strong>{activeCert.recipient.toUpperCase()}</strong>
            </p>

            <p className="rpg-lore-summary">{activeCert.summary}</p>

            <div className="rpg-rune-tags" aria-label="Credential domains">
              {activeCert.skills.map((skill) => (
                <span className="rpg-rune-tag" key={skill}>{skill}</span>
              ))}
            </div>

            <div className="rpg-cert-actions">
              {activeCert.verifyUrl ? (
                <>
                  <a
                    className="rpg-gold-btn"
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playSound("select")}
                  >
                    {activeCert.verifyActionLabel || "VERIFY CREDENTIAL ↗"}
                  </a>
                  <button
                    type="button"
                    className="rpg-gold-btn rpg-gold-btn--ghost"
                    onClick={() => {
                      playSound("select");
                      setLightboxOpen(true);
                    }}
                  >
                    INSPECT SEAL
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="rpg-gold-btn"
                  onClick={() => {
                    playSound("select");
                    setLightboxOpen(true);
                  }}
                >
                  INSPECT SEAL
                </button>
              )}
              <a
                className="rpg-gold-btn rpg-gold-btn--ghost"
                href={assetUrl(activeCert.pdf || activeCert.image)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound("click")}
              >
                {activeCert.pdf ? "OPEN PDF ↗" : "OPEN IMAGE ↗"}
              </a>
            </div>
          </div>
        </section>

        {/* RIGHT VAULT: Official Issuer Badge Medallion Sockets */}
        <aside className="rpg-gothic-panel rpg-cert-vault" aria-label="Certificate seal vault">
          <div className="rpg-cert-vault__head">
            <h3 className="rpg-socket-heading">SEAL VAULT</h3>
            <span className="rpg-cert-vault__sub">
              {visibleCerts.length} {filter === "ALL" ? "VERIFIED SEALS" : `${filter.toUpperCase()} SEALS`} · JAN 2024 – DEC 2026
            </span>
          </div>

          <div className="rpg-cert-grid" role="listbox" aria-label="Select a certificate seal">
            {visibleCerts.map((cert) => {
              const isSelected = cert.id === activeCert.id;
              return (
                <button
                  key={cert.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  data-accent={cert.accent}
                  className={`rpg-cert-socket${isSelected ? " is-selected" : ""}`}
                  onMouseEnter={() => playSound("hover")}
                  onClick={() => selectCert(cert)}
                >
                  <div className="rpg-cert-socket__medallion">
                    {isSelected && <span className="rpg-socket-chevron rpg-socket-chevron--l" aria-hidden="true">‹</span>}
                    <div className="rpg-cert-socket__emblem">
                      <img src={assetUrl(cert.badge)} alt={`${cert.title} badge`} />
                    </div>
                    {isSelected && <span className="rpg-socket-chevron rpg-socket-chevron--r" aria-hidden="true">›</span>}
                  </div>
                  <strong className="rpg-cert-socket__name">{cert.shortTitle}</strong>
                  <span className="rpg-cert-socket__date">{cert.shortDate}</span>
                </button>
              );
            })}
          </div>

          <dl className="rpg-cert-metrics">
            <div>
              <dt>TOTAL SEALS</dt>
              <dd className="is-gold">{issuerCounts.total}</dd>
            </div>
            <div>
              <dt>IBM SKILLSBUILD</dt>
              <dd>{issuerCounts.ibm}</dd>
            </div>
            <div>
              <dt>KAGGLE</dt>
              <dd>{issuerCounts.kaggle}</dd>
            </div>
            <div>
              <dt>HONOR &amp; EXAM</dt>
              <dd className="is-emerald">{issuerCounts.codechum + issuerCounts.academic}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {lightboxOpen && (
        <CertificateLightbox
          cert={activeCert}
          onClose={() => {
            playSound("click");
            setLightboxOpen(false);
          }}
          onStep={stepCert}
        />
      )}
    </div>
  );
}
