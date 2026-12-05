import { useEffect, useRef } from "react";
import { useApp } from "../context/AppContext.jsx";
import { assetUrl } from "../utils/assetUrl.js";
import MusicToggle from "./MusicToggle.jsx";

const LOCATIONS = [
  { action: "profile", label: "START JOURNEY" },
  { action: "profile", label: "CHARACTER" },
  { action: "quests", label: "EXPERIENCE" },
  { action: "projects", label: "PROJECTS" },
  { action: "inventory", label: "SKILLS" },
  { action: "certificates", label: "CERTIFICATES" },
  { action: "contact", label: "CONTACT" },
];

// Deterministic ember sparks rising from the altar and side braziers
const EMBER_SPECS = [
  { x: 54, size: 3.5, dur: 7.4, delay: 0.0, drift: 18, tone: "gold" },
  { x: 58, size: 2.5, dur: 9.2, delay: -2.1, drift: -14, tone: "crimson" },
  { x: 61, size: 4.0, dur: 6.8, delay: -4.4, drift: 24, tone: "gold" },
  { x: 63, size: 2.2, dur: 10.6, delay: -1.3, drift: -20, tone: "gold" },
  { x: 66, size: 3.0, dur: 8.1, delay: -5.8, drift: 12, tone: "crimson" },
  { x: 56, size: 2.8, dur: 11.4, delay: -3.2, drift: 26, tone: "gold" },
  { x: 60, size: 4.4, dur: 7.9, delay: -6.7, drift: -18, tone: "gold" },
  { x: 64, size: 2.4, dur: 9.8, delay: -0.9, drift: 15, tone: "crimson" },
  { x: 68, size: 3.2, dur: 8.7, delay: -4.1, drift: -24, tone: "gold" },
  { x: 52, size: 2.6, dur: 12.1, delay: -7.5, drift: 22, tone: "crimson" },
  { x: 59, size: 3.6, dur: 7.2, delay: -3.6, drift: -10, tone: "gold" },
  { x: 62, size: 2.0, dur: 10.2, delay: -8.3, drift: 19, tone: "gold" },
  { x: 65, size: 3.8, dur: 8.4, delay: -2.8, drift: -22, tone: "gold" },
  { x: 69, size: 2.5, dur: 11.0, delay: -5.2, drift: 16, tone: "crimson" },
  { x: 10, size: 3.0, dur: 8.9, delay: -1.7, drift: 14, tone: "crimson" },
  { x: 14, size: 2.4, dur: 10.5, delay: -4.9, drift: -12, tone: "gold" },
  { x: 18, size: 3.2, dur: 7.8, delay: -6.4, drift: 20, tone: "crimson" },
  { x: 86, size: 3.4, dur: 8.3, delay: -2.5, drift: -18, tone: "crimson" },
  { x: 90, size: 2.6, dur: 9.6, delay: -5.5, drift: 14, tone: "gold" },
  { x: 94, size: 3.8, dur: 7.5, delay: -0.6, drift: -16, tone: "crimson" },
  { x: 48, size: 2.2, dur: 11.8, delay: -4.7, drift: 24, tone: "gold" },
  { x: 57, size: 3.0, dur: 6.9, delay: -1.9, drift: -15, tone: "gold" },
  { x: 67, size: 2.8, dur: 9.4, delay: -7.1, drift: 21, tone: "gold" },
  { x: 74, size: 2.4, dur: 10.9, delay: -3.8, drift: -19, tone: "crimson" },
  { x: 38, size: 2.0, dur: 12.6, delay: -6.1, drift: 14, tone: "gold" },
  { x: 44, size: 2.6, dur: 9.9, delay: -2.3, drift: -12, tone: "crimson" },
  { x: 79, size: 3.0, dur: 8.6, delay: -5.0, drift: 16, tone: "gold" },
  { x: 83, size: 2.2, dur: 11.2, delay: -8.9, drift: -14, tone: "gold" },
];

export default function TitleScreen({ titleIndex, setTitleIndex, booting = false }) {
  const { showTitle, muted, reduceMotion, playSound, enterPortfolio, toggleMuted } = useApp();
  const screenRef = useRef(null);

  function handleAction(action) {
    playSound("select");
    enterPortfolio(action);
  }

  function handlePointerMove(e) {
    if (reduceMotion || !showTitle || !screenRef.current) return;
    const rect = screenRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    screenRef.current.style.setProperty("--mx", nx.toFixed(3));
    screenRef.current.style.setProperty("--my", ny.toFixed(3));
  }

  function handlePointerLeave() {
    if (!screenRef.current) return;
    screenRef.current.style.setProperty("--mx", "0");
    screenRef.current.style.setProperty("--my", "0");
  }

  useEffect(() => {
    if (titleIndex >= LOCATIONS.length) setTitleIndex(0);
  }, [titleIndex, setTitleIndex]);

  useEffect(() => {
    if (reduceMotion && screenRef.current) {
      screenRef.current.style.setProperty("--mx", "0");
      screenRef.current.style.setProperty("--my", "0");
    }
  }, [reduceMotion]);

  const revealed = !booting && showTitle;

  return (
    <section
      ref={screenRef}
      id="screen-title"
      className={`screen screen--active${showTitle ? "" : " screen--hidden"}`}
      data-screen="title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Living AAA Cathedral Sanctum Intro Backdrop */}
      <div className="title-bg" aria-hidden="true">
        <div className="title-bg__parallax">
          <div className="title-bg__scene">
            <img src={assetUrl("assets/rpg/title-sanctum-bg.jpg")} alt="" className="title-bg__img" />

            {/* Live Spinning Arcane Armillary Overlay locked to Cathedral Altar */}
            <div className="title-altar-fx">
              <span className="title-altar-fx__core"></span>
              <span className="title-altar-fx__ring title-altar-fx__ring--a"></span>
              <span className="title-altar-fx__ring title-altar-fx__ring--b"></span>
              <span className="title-altar-fx__ring title-altar-fx__ring--c"></span>
              <svg viewBox="0 0 240 240" className="title-altar-fx__runes">
                <circle cx="120" cy="120" r="106" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" />
                <circle cx="120" cy="120" r="88" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="18 8 4 8" />
                <circle cx="120" cy="120" r="68" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="title-bg__vignette"></div>
        <div className="title-bg__rays">
          <span className="title-bg__ray title-bg__ray--primary"></span>
          <span className="title-bg__ray title-bg__ray--secondary"></span>
        </div>
        <div className="title-bg__torch-glow"></div>
        <div className="title-bg__mist title-bg__mist--one"></div>
        <div className="title-bg__mist title-bg__mist--two"></div>
        <div className="title-bg__mist title-bg__mist--three"></div>
      </div>

      {/* Rising Ember Sparks & Atmospheric Motes */}
      <div className="title-embers" aria-hidden="true">
        {EMBER_SPECS.map((ember, idx) => (
          <span
            key={idx}
            className={`title-ember title-ember--${ember.tone}`}
            style={{
              "--x": `${ember.x}%`,
              "--size": `${ember.size}px`,
              "--dur": `${ember.dur}s`,
              "--delay": `${ember.delay}s`,
              "--drift": `${ember.drift}px`,
            }}
          ></span>
        ))}
      </div>

      {/* Cinematic Letterbox Reveal */}
      <div className={`title-cinematic-bars${revealed ? " is-open" : ""}`} aria-hidden="true">
        <span className="title-cinematic-bar title-cinematic-bar--top"></span>
        <span className="title-cinematic-bar title-cinematic-bar--bottom"></span>
      </div>

      <div className="title-stage">
        <div className={`title-frame${revealed ? " is-revealed" : ""}`}>
          <p className="title-eyebrow">CHRONICLES OF CODE | REALM V1.0</p>
          <h1 className="title-name">John Benedict B. Nacua</h1>
          <p className="title-role">Aspiring Software Developer · Lv. 21 Warden</p>

          <div className="title-divider" aria-hidden="true">
            <span></span><i>◆</i><span></span>
          </div>

          <nav className="title-menu" aria-label="Portfolio main menu">
            {LOCATIONS.map((item, i) => (
              <button
                key={item.label}
                type="button"
                style={{ "--item-idx": i }}
                className={`title-menu__item${i === titleIndex ? " is-selected" : ""}`}
                data-action={item.action}
                onMouseEnter={() => {
                  setTitleIndex(i);
                  playSound("hover");
                }}
                onClick={() => handleAction(item.action)}
              >
                <span className="cursor" aria-hidden="true">◆</span>
                <span className="title-menu__label">{item.label}</span>
              </button>
            ))}
          </nav>

          <p className="title-hint">
            <kbd>ENTER</kbd> SELECT &nbsp;&middot;&nbsp; <kbd>↑ ↓</kbd> NAVIGATE
          </p>
        </div>
      </div>

      <button
        id="mute-toggle"
        className="icon-btn"
        aria-pressed={muted}
        title={muted ? "Unmute sound effects" : "Mute sound effects"}
        onClick={toggleMuted}
      >
        <span className={`sound-icon${muted ? " is-muted" : ""}`} aria-hidden="true"></span>
      </button>
      <MusicToggle className="music-toggle--title" />
    </section>
  );
}
