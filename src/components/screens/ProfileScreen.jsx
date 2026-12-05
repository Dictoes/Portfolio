import { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { assetUrl } from "../../utils/assetUrl.js";

const ACHIEVEMENTS = [
  { icon: "★", title: "OUTSTANDING STUDENT", detail: "Academic achievement · 2022-2024", tier: "gold", certId: "scc-honor-roll" },
  { icon: "◆", title: "RESEARCH LEADER", detail: "Research leadership · 2022-2024", tier: "rare" },
  { icon: "⚙", title: "TECHNICAL OPERATIONS", detail: "CSS · 2026-2027", tier: "emerald" },
  { icon: "⌘", title: "JAVA CERTIFICATION", detail: "EXCEPTIONAL PERFORMANCE · PROGRAMMING RANK", tier: "crimson", certId: "codechum-java-oop" },
  { icon: "✦", title: "240-HOUR IMMERSION", detail: "PC building and technical support", tier: "rare", certId: "ragomez-work-immersion" },
];

const CORE_ATTRIBUTES = [
  { code: "INT", label: "Problem Solving", val: 88 },
  { code: "DEX", label: "UI/UX & Web", val: 90 },
  { code: "STR", label: "Hardware & Net", val: 78 },
  { code: "WIS", label: "AI-Assisted Dev", val: 85 },
];

export default function ProfileScreen() {
  const { playSound, showScreen, openCertificate } = useApp();
  const [photoFailed, setPhotoFailed] = useState(false);
  const [chronicleOpen, setChronicleOpen] = useState(false);
  const [selectedAchIndex, setSelectedAchIndex] = useState(0);
  const activeAch = ACHIEVEMENTS[selectedAchIndex] || ACHIEVEMENTS[0];

  function toggleChronicle() {
    playSound(chronicleOpen ? "click" : "select");
    setChronicleOpen((open) => !open);
  }

  return (
    <div className="rpg-three-col rpg-three-col--character">
      {/* LEFT COLUMN: Character Vitals & Lore Trigger */}
      <section className="rpg-col-left" aria-label="Developer character status">
        <p className="rpg-eyebrow">CHARACTER SHEET</p>
        <h2 className="rpg-hero-title">JOHN BENEDICT B. NACUA</h2>
        <p className="rpg-meta-line">
          LVL 21 &nbsp;&middot;&nbsp; <span>WARDEN</span>
        </p>

        <div className="rpg-bars" aria-label="Character resources">
          <div className="rpg-bar rpg-bar--hp">
            <div className="rpg-bar__top">
              <span>HEALTH</span>
              <strong>100 / 100</strong>
            </div>
            <div className="rpg-bar__track" role="progressbar" aria-label="Health points" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
              <span style={{ width: "100%" }}></span>
            </div>
          </div>

          <div className="rpg-bar rpg-bar--mp">
            <div className="rpg-bar__top">
              <span>STAMINA</span>
              <strong>100 / 100</strong>
            </div>
            <div className="rpg-bar__track" role="progressbar" aria-label="Stamina points" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
              <span style={{ width: "100%" }}></span>
            </div>
          </div>

          <div className="rpg-bar rpg-bar--xp">
            <div className="rpg-bar__top">
              <span>EXPERIENCE</span>
              <strong>3 YEARS</strong>
            </div>
            <div className="rpg-bar__track" role="progressbar" aria-label="Experience progress" aria-valuenow="82" aria-valuemin="0" aria-valuemax="100">
              <span style={{ width: "50%" }}></span>
            </div>
          </div>
        </div>

        <dl className="rpg-vitals">
          <div>
            <dt>CLASS</dt>
            <dd>SOFTWARE DEVELOPER</dd>
          </div>
          <div>
            <dt>GWA</dt>
            <dd>4.2</dd>
          </div>
          <div className="rpg-vitals__wide">
            <dt>CITADEL / SCHOOL</dt>
            <dd>Cebu Institute of Technology - University</dd>
          </div>
        </dl>

        <p className="rpg-lore-summary">
          Aspiring software developer forging practical web, Android, and 2D game experiences through curiosity, hands-on craft, and modern AI-assisted workflows.
        </p>

        <div className="rpg-active-quest" aria-label="Current quest status">
          <div className="rpg-active-quest__head">
            <span className="rpg-online-pill__dot" aria-hidden="true"></span>
            <span>ACTIVE QUEST · 2026–2027</span>
          </div>
          <p className="rpg-active-quest__text">
            Open for software internships &amp; collaborations — currently leveling up full-stack React, Spring Boot, and AI workflows.
          </p>
          <button
            type="button"
            className="rpg-gold-btn rpg-profile-cta"
            onClick={() => {
              playSound("click");
              showScreen("contact");
            }}
          >
            OPEN CHANNEL
          </button>
        </div>

        <div className="rpg-profile-actions">
          <div className="rpg-btn-wrap">
            <button
              type="button"
              className="rpg-gold-btn"
              onClick={toggleChronicle}
            >
              {chronicleOpen ? "CLOSE CHRONICLE" : "READ CHRONICLE"}
            </button>
            <span className="rpg-btn-hint" aria-hidden="true">STORY SCROLL</span>
          </div>

          <div className="rpg-btn-wrap">
            <a
              className="rpg-gold-btn rpg-gold-btn--ghost"
              href={assetUrl("assets/John_Benedict_Nacua_Resume.pdf")}
              download="John_Benedict_Nacua_Resume.pdf"
              onClick={() => playSound("select")}
            >
              DOWNLOAD RESUME
            </a>
            <span className="rpg-btn-hint" aria-hidden="true">PDF SCROLL</span>
          </div>
        </div>
      </section>

      {/* CENTER STAGE: Seamless Portrait Reliquary */}
      <div className="rpg-col-center rpg-portrait-stage">
        <div className="rpg-reliquary">
          <span className="rpg-reliquary__arch" aria-hidden="true"></span>
          {!photoFailed ? (
            <img
              src={assetUrl("assets/profile-cutout.png")}
              alt="John Benedict B. Nacua portrait"
              className="rpg-reliquary__img"
              onError={() => setPhotoFailed(true)}
            />
          ) : (
            <div className="profile-photo-placeholder">
              <span className="profile-photo-placeholder__icon" aria-hidden="true"></span>
              <strong>YOUR PHOTO</strong>
              <span>Replace public/assets/profile-cutout.png</span>
            </div>
          )}
          <div className="rpg-reliquary__caption">
            <span>WARDEN · LV. 21</span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Attributes & Teardrop Trophy Sockets */}
      <aside className="rpg-col-right rpg-gothic-panel">
        <div className="rpg-socket-group">
          <h3 className="rpg-socket-heading">ATTRIBUTES</h3>
          <div className="rpg-attr-grid">
            {CORE_ATTRIBUTES.map((attr) => (
              <div className="rpg-attr-card" key={attr.code}>
                <div className="rpg-teardrop rpg-teardrop--attr" aria-hidden="true">
                  <div className="rpg-teardrop__inner">
                    <span className="rpg-teardrop__val">{attr.val}</span>
                  </div>
                </div>
                <strong className="rpg-attr-card__code">{attr.code}</strong>
                <small className="rpg-attr-card__label">{attr.label}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="rpg-socket-group">
          <h3 className="rpg-socket-heading">ACHIEVEMENTS</h3>
          <div className="rpg-teardrop-cluster rpg-teardrop-cluster--5" role="list" aria-label="Achievements">
            {ACHIEVEMENTS.map((ach, index) => {
              const isSelected = index === selectedAchIndex;
              return (
                <button
                  key={ach.title}
                  type="button"
                  className={`rpg-teardrop-btn${isSelected ? " is-selected" : ""}`}
                  data-tier={ach.tier}
                  aria-pressed={isSelected}
                  title={ach.title}
                  onClick={() => {
                    playSound("select");
                    setSelectedAchIndex(index);
                  }}
                >
                  {isSelected && <span className="rpg-socket-chevron rpg-socket-chevron--l" aria-hidden="true">‹</span>}
                  <span className="rpg-teardrop">
                    <span className="rpg-teardrop__inner">
                      <span className="rpg-teardrop__glyph">{ach.icon}</span>
                    </span>
                  </span>
                  {isSelected && <span className="rpg-socket-chevron rpg-socket-chevron--r" aria-hidden="true">›</span>}
                  {isSelected && <span className="rpg-socket-pips" aria-hidden="true">❖</span>}
                </button>
              );
            })}
          </div>

          <div className="rpg-ach-readout" aria-live="polite">
            <span className="rpg-ach-readout__eyebrow">TROPHY #{String(selectedAchIndex + 1).padStart(2, "0")} · UNLOCKED</span>
            <h4>{activeAch.title}</h4>
            <p>{activeAch.detail}</p>
            {activeAch.certId && (
              <button
                type="button"
                className="rpg-gold-btn rpg-profile-cta"
                onClick={() => {
                  playSound("select");
                  openCertificate(activeAch.certId);
                }}
              >
                INSPECT SEAL IN VAULT
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* EXPANDED CHRONICLE OVERLAY */}
      {chronicleOpen && (
        <div className="rpg-chronicle-backdrop" role="presentation" onClick={(e) => e.target === e.currentTarget && toggleChronicle()}>
          <article className="rpg-chronicle rpg-panel" role="dialog" aria-modal="true" aria-labelledby="chronicle-title">
            <button type="button" className="project-detail__close" aria-label="Close chronicle" onClick={toggleChronicle}>×</button>
            <p className="rpg-eyebrow">A NEW CHAPTER BEGINS</p>
            <h3 id="chronicle-title">WELCOME TO MY PORTFOLIO.</h3>
            <p className="rpg-chronicle__body">
              I’m an aspiring software developer who enjoys learning through hands-on experience and turning challenges into opportunities to grow.
            </p>
            <p className="rpg-chronicle__body">
              I’m someone who values curiosity, problem-solving, and continuous improvement. Every experience has helped me become more adaptable, persistent, and confident in taking on new challenges.
            </p>
            <p className="rpg-chronicle__body">
              As I continue developing my skills, I also make use of modern AI tools to speed up development, explore ideas, solve problems, and bring useful features to life.
            </p>
            <p className="rpg-chronicle__body">
              I’ve learned how to write effective prompts and clearly communicate the features and results I want, using AI as a development partner while still understanding, refining, and implementing the solutions myself.
            </p>
            <p className="rpg-chronicle__body">
              For me, technology is not just about writing code. It’s about learning how different tools can work together to turn an idea into something useful.
            </p>
            <p className="rpg-chronicle__body">
              I’m always looking forward to the next challenge, the next thing to learn, and the opportunity to grow along the way.
            </p>
            <div className="rpg-chronicle__actions">
              <button type="button" className="rpg-gold-btn" onClick={toggleChronicle}>
                CLOSE CHRONICLE
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
