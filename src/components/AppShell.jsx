import { useEffect } from "react";
import { useApp } from "../context/AppContext.jsx";
import Nav from "./Nav.jsx";
import ProfileScreen from "./screens/ProfileScreen.jsx";
import SkillsScreen from "./screens/SkillsScreen.jsx";
import ProjectsScreen from "./screens/ProjectsScreen.jsx";
import InventoryScreen from "./screens/InventoryScreen.jsx";
import CertificatesScreen from "./screens/CertificatesScreen.jsx";
import ExperienceScreen from "./screens/ExperienceScreen.jsx";
import ContactScreen from "./screens/ContactScreen.jsx";
import MusicToggle from "./MusicToggle.jsx";
import PortfolioAssistant from "./PortfolioAssistant.jsx";

export default function AppShell() {
  const {
    showTitle,
    currentScreen,
    reduceMotion,
    muted,
    toggleMuted,
    openSettings,
    returnToTitle,
    playSound,
  } = useApp();

  useEffect(() => {
    const appMain = document.getElementById("app-main");
    if (appMain) {
      appMain.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, [currentScreen, reduceMotion]);

  function screenClass(name) {
    return `screen${currentScreen === name ? " screen--active" : ""}`;
  }

  return (
    <div id="app-shell" className="app-shell" hidden={showTitle}>
      {/* Living Dark-Fantasy Ambient Background Stage */}
      <div className="rpg-ambient-bg" data-realm={currentScreen} aria-hidden="true">
        <div className="rpg-bg-realm-glow"></div>
        <div className="rpg-bg-mist rpg-bg-mist--one"></div>
        <div className="rpg-bg-mist rpg-bg-mist--two"></div>
        <div className="rpg-bg-sigil">
          <svg viewBox="0 0 600 600" className="rpg-bg-sigil__outer">
            <circle cx="300" cy="300" r="260" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 10" />
            <circle cx="300" cy="300" r="228" fill="none" stroke="currentColor" strokeWidth="0.7" />
            <polygon points="300,32 532,434 68,434" fill="none" stroke="currentColor" strokeWidth="0.6" />
          </svg>
          <svg viewBox="0 0 600 600" className="rpg-bg-sigil__inner">
            <circle cx="300" cy="300" r="176" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 12" />
            <polygon points="300,520 510,160 90,160" fill="none" stroke="currentColor" strokeWidth="0.6" />
            <circle cx="300" cy="300" r="118" fill="none" stroke="currentColor" strokeWidth="0.8" />
          </svg>
        </div>
        <div className="rpg-bg-embers rpg-bg-embers--far"></div>
        <div className="rpg-bg-embers rpg-bg-embers--near"></div>
      </div>

      <header className="rpg-topbar">
        <Nav />

        <div className="rpg-topbar__right">
          <MusicToggle />
          <button
            type="button"
            className={`rpg-topbar__btn${muted ? " is-muted" : ""}`}
            aria-pressed={muted}
            title={muted ? "Unmute SFX (M)" : "Mute SFX (M)"}
            onClick={toggleMuted}
          >
            {muted ? "SFX OFF" : "SFX ON"}
          </button>
          <button
            type="button"
            className="rpg-topbar__btn rpg-topbar__btn--gear"
            title="Settings (S)"
            aria-label="Open Settings"
            onClick={() => {
              playSound("click");
              openSettings();
            }}
          >
            ⚙
          </button>
        </div>
      </header>

      <main className="app-main" id="app-main">
        <section className={screenClass("profile")} data-screen="profile" id="screen-profile">
          <ProfileScreen />
        </section>
        <section className={screenClass("skills")} data-screen="skills" id="screen-skills">
          <SkillsScreen />
        </section>
        <section className={screenClass("projects")} data-screen="projects" id="screen-projects">
          <ProjectsScreen />
        </section>
        <section className={screenClass("inventory")} data-screen="inventory" id="screen-inventory">
          <InventoryScreen />
        </section>
        <section className={screenClass("certificates")} data-screen="certificates" id="screen-certificates">
          <CertificatesScreen />
        </section>
        <section className={screenClass("quests")} data-screen="quests" id="screen-experience">
          <ExperienceScreen />
        </section>
        <section className={screenClass("contact")} data-screen="contact" id="screen-contact">
          <ContactScreen />
        </section>
      </main>

      <footer className="rpg-keybar" aria-label="Keyboard controls">
        <button
          type="button"
          className="rpg-keybar__item"
          onClick={() => {
            playSound("click");
            returnToTitle();
          }}
        >
          <kbd>ESC</kbd> <span>Title</span>
        </button>
        <span className="rpg-keybar__item">
          <kbd>Q / E</kbd> <span>Switch Tab</span>
        </span>
        <span className="rpg-keybar__item">
          <kbd>1 - 6</kbd> <span>Jump</span>
        </span>
        <button type="button" className="rpg-keybar__item" onClick={toggleMuted}>
          <kbd>M</kbd> <span>{muted ? "Unmute" : "Mute"}</span>
        </button>
        <button
          type="button"
          className="rpg-keybar__item"
          onClick={() => {
            playSound("click");
            openSettings();
          }}
        >
          <kbd>S</kbd> <span>Settings</span>
        </button>
      </footer>

      <PortfolioAssistant />
    </div>
  );
}
