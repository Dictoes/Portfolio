import { useEffect, useRef } from "react";
import { useApp } from "../context/AppContext.jsx";

export default function SettingsModal() {
  const {
    settingsOpen,
    closeSettings,
    returnToTitle,
    muted,
    toggleMuted,
    musicEnabled,
    toggleMusic,
    reduceMotion,
    toggleReduceMotion,
    playSound,
  } = useApp();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (settingsOpen && closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
  }, [settingsOpen]);

  if (!settingsOpen) return null;

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) closeSettings();
  }

  function handleClose() {
    playSound("click");
    closeSettings();
  }

  function handleReturnTitle() {
    playSound("click");
    closeSettings();
    returnToTitle();
  }

  return (
    <div id="settings-modal" className="modal" role="presentation" onClick={handleBackdropClick}>
      <div
        className="modal__panel rpg-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
      >
        <div className="modal__header">
          <p className="modal__eyebrow">SYSTEM MENU</p>
          <h3 className="modal__title" id="settings-modal-title">SETTINGS</h3>
        </div>

        <div className="modal__rows">
          <div className="modal__row">
            <div className="modal__label">
              <span>SOUND EFFECTS</span>
              <small>UI clicks &amp; selection chimes</small>
            </div>
            <button
              id="settings-mute-btn"
              type="button"
              className={`pixel-btn pixel-btn--small modal__switch${!muted ? " is-on" : ""}`}
              aria-pressed={!muted}
              onClick={toggleMuted}
            >
              {muted ? "OFF" : "ON"}
            </button>
          </div>

          <div className="modal__row">
            <div className="modal__label">
              <span>MUSIC</span>
              <small>Overworld background theme</small>
            </div>
            <button
              id="settings-music-btn"
              type="button"
              className={`pixel-btn pixel-btn--small modal__switch${musicEnabled ? " is-on" : ""}`}
              aria-pressed={musicEnabled}
              onClick={toggleMusic}
            >
              {musicEnabled ? "ON" : "OFF"}
            </button>
          </div>

          <div className="modal__row">
            <div className="modal__label">
              <span>REDUCE MOTION</span>
              <small>Disable embers &amp; fast transitions</small>
            </div>
            <button
              id="settings-motion-btn"
              type="button"
              className={`pixel-btn pixel-btn--small modal__switch${reduceMotion ? " is-on" : ""}`}
              aria-pressed={reduceMotion}
              onClick={toggleReduceMotion}
            >
              {reduceMotion ? "ON" : "OFF"}
            </button>
          </div>
        </div>

        <div className="modal__actions">
          <button
            type="button"
            className="rpg-gold-btn rpg-gold-btn--ghost"
            onClick={handleReturnTitle}
          >
            RETURN TO TITLE
          </button>
          <button
            id="settings-close"
            type="button"
            className="rpg-gold-btn"
            ref={closeBtnRef}
            onClick={handleClose}
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}
