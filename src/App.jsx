import { useCallback, useEffect, useState } from "react";
import { AppProvider, useApp } from "./context/AppContext.jsx";
import TitleScreen from "./components/TitleScreen.jsx";
import AppShell from "./components/AppShell.jsx";
import SettingsModal from "./components/SettingsModal.jsx";
import TransitionOverlay from "./components/TransitionOverlay.jsx";
import RpgCursor from "./components/RpgCursor.jsx";

const LOADER_STAGES = [
  "AWAKENING THE CATHEDRAL SANCTUM...",
  "FORGING WARDEN CHRONICLES...",
  "UNSEALING RELIC ARCHIVE...",
  "ATTUNING SKILL CONSTELLATION...",
  "OPENING SANCTUM GATES...",
];

const LOADER_TIPS = [
  "Tip: Hover over any quest screenshot or certificate seal to inspect it in 3D.",
  "Tip: Navigate across halls using keys 1–6 or Q / E.",
  "Tip: Hover the Warden Knight in Skills to reveal his true face.",
];

const SCREEN_ORDER = ["profile", "quests", "projects", "inventory", "certificates", "contact"];

const KEY_TO_SCREEN = {
  1: "profile",
  2: "quests",
  3: "projects",
  4: "inventory",
  5: "certificates",
  6: "contact",
};

const TITLE_MENU_LENGTH = 7;
const TITLE_SCREENS = ["profile", "profile", "quests", "projects", "inventory", "certificates", "contact"];

function Shell() {
  const {
    showTitle,
    currentScreen,
    settingsOpen,
    reduceMotion,
    showScreen,
    enterPortfolio,
    returnToTitle,
    toggleMuted,
    openSettings,
    closeSettings,
  } = useApp();
  const [titleIndex, setTitleIndex] = useState(0);
  const [booting, setBooting] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("boot") === "1") return true;
      if (params.get("boot") === "0") return false;
      if (params.get("screen")) return false;
      return sessionStorage.getItem("portfolio-booted") !== "1";
    } catch {
      return true;
    }
  });

  const finishBoot = useCallback(() => {
    setBooting(false);
    try {
      sessionStorage.setItem("portfolio-booted", "1");
    } catch {
      // Session storage may be unavailable; the boot still completes.
    }
  }, []);

  useEffect(() => {
    if (!booting) return undefined;
    const duration = reduceMotion ? 450 : 2100;
    const timer = window.setTimeout(finishBoot, duration);
    return () => window.clearTimeout(timer);
  }, [booting, reduceMotion, finishBoot]);

  useEffect(() => {
    function handleKeydown(e) {
      if (booting) {
        if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
          e.preventDefault();
          finishBoot();
        }
        return;
      }

      const target = e.target;
      const isTypingTarget =
        target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const isAssistantTarget =
        target instanceof HTMLElement && target.closest("[data-portfolio-assistant]");
      if (isTypingTarget || isAssistantTarget) return;

      if (showTitle) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          enterPortfolio(TITLE_SCREENS[titleIndex]);
        } else if (e.key === "ArrowDown") {
          setTitleIndex((i) => (i + 1) % TITLE_MENU_LENGTH);
        } else if (e.key === "ArrowUp") {
          setTitleIndex((i) => (i - 1 + TITLE_MENU_LENGTH) % TITLE_MENU_LENGTH);
        }
        return;
      }

      if (settingsOpen) {
        if (e.key === "Escape" || e.key.toLowerCase() === "s") closeSettings();
        return;
      }

      const lower = e.key.toLowerCase();
      if (e.key === "Escape") {
        returnToTitle();
      } else if (KEY_TO_SCREEN[e.key]) {
        showScreen(KEY_TO_SCREEN[e.key]);
      } else if (lower === "q") {
        const idx = SCREEN_ORDER.indexOf(currentScreen);
        const prev = SCREEN_ORDER[(idx - 1 + SCREEN_ORDER.length) % SCREEN_ORDER.length];
        showScreen(prev);
      } else if (lower === "e") {
        const idx = SCREEN_ORDER.indexOf(currentScreen);
        const next = SCREEN_ORDER[(idx + 1) % SCREEN_ORDER.length];
        showScreen(next);
      } else if (lower === "m") {
        toggleMuted();
      } else if (lower === "s") {
        openSettings();
      }
    }

    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  }, [
    booting,
    finishBoot,
    showTitle,
    currentScreen,
    settingsOpen,
    titleIndex,
    showScreen,
    enterPortfolio,
    returnToTitle,
    toggleMuted,
    openSettings,
    closeSettings,
  ]);

  return (
    <>
      <div className="crt-overlay" aria-hidden="true"></div>

      <TitleScreen titleIndex={titleIndex} setTitleIndex={setTitleIndex} booting={booting} />
      {booting && <BootOverlay reduceMotion={reduceMotion} onSkip={finishBoot} />}
      <AppShell />
      <SettingsModal />
      <TransitionOverlay />
      <RpgCursor />

      <Announcer />
    </>
  );
}

function BootOverlay({ reduceMotion, onSkip }) {
  const [progress, setProgress] = useState(() => (reduceMotion ? 100 : 12));
  const [tipIndex] = useState(() => {
    try {
      return Math.floor(Math.random() * LOADER_TIPS.length);
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    if (reduceMotion) {
      setProgress(100);
      return undefined;
    }
    const startedAt = performance.now();
    const totalMs = 1780;
    let rafId = 0;

    function tick(now) {
      const t = Math.min((now - startedAt) / totalMs, 1);
      // Smooth ease-out curve matching classic AAA RPG loading gauges
      const eased = 1 - Math.pow(1 - t, 2.4);
      setProgress(Math.max(8, Math.round(eased * 100)));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reduceMotion]);

  const stageIdx = Math.min(
    LOADER_STAGES.length - 1,
    Math.floor((progress / 100) * LOADER_STAGES.length)
  );

  return (
    <div
      className="rpg-loader"
      role="status"
      aria-live="polite"
      onClick={onSkip}
    >
      <div className="rpg-loader__vignette" aria-hidden="true"></div>

      <div className="rpg-loader__center">
        {/* Spinning Arcane Astrolabe Seal */}
        <div className="rpg-loader__crest" aria-hidden="true">
          <svg viewBox="0 0 180 180" className="rpg-loader__svg rpg-loader__svg--outer">
            <circle cx="90" cy="90" r="82" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" strokeWidth="0.8" />
            <polygon points="90,14 156,128 24,128" fill="none" stroke="currentColor" strokeWidth="0.8" />
          </svg>
          <svg viewBox="0 0 180 180" className="rpg-loader__svg rpg-loader__svg--inner">
            <circle cx="90" cy="90" r="54" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="16 6 3 6" />
            <polygon points="90,152 146,56 34,56" fill="none" stroke="currentColor" strokeWidth="0.7" />
          </svg>
          <span className="rpg-loader__diamond">◆</span>
        </div>

        <p className="rpg-loader__eyebrow">CHRONICLES OF CODE | REALM V1.0</p>
        <h2 className="rpg-loader__title">ENTERING THE SANCTUM</h2>

        {/* Ornate Tapered Gold Progress Bar */}
        <div className="rpg-loader__gauge-wrap">
          <div className="rpg-loader__status-row">
            <span className="rpg-loader__stage">{LOADER_STAGES[stageIdx]}</span>
            <strong className="rpg-loader__pct">{progress}%</strong>
          </div>
          <div className="rpg-loader__track" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
            <span className="rpg-loader__fill" style={{ width: `${progress}%` }}>
              <span className="rpg-loader__spark" aria-hidden="true"></span>
            </span>
          </div>
        </div>

        <div className="rpg-loader__divider" aria-hidden="true">
          <span></span><i>◆</i><span></span>
        </div>

        <p className="rpg-loader__tip">{LOADER_TIPS[tipIndex]}</p>
        <p className="rpg-loader__skip">CLICK OR PRESS ANY KEY TO CONTINUE</p>
      </div>
    </div>
  );
}

function Announcer() {
  const { announcement } = useApp();
  return (
    <div id="a11y-announcer" className="sr-only" aria-live="polite">
      {announcement}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
