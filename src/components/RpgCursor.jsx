import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext.jsx";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], [role="option"], summary, label, .rpg-cert-pedestal';
const TEXT_INPUT_SELECTOR = 'input:not([type="button"]):not([type="submit"]), textarea, select, [contenteditable="true"]';

export default function RpgCursor() {
  const { reduceMotion } = useApp();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState("default"); // "default" | "pointer" | "text"
  const [pressed, setPressed] = useState(false);

  const bladeRef = useRef(null);
  const ringRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100, rx: -100, ry: -100 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const syncEnabled = () => setEnabled(mq.matches);
    syncEnabled();
    mq.addEventListener?.("change", syncEnabled);
    return () => mq.removeEventListener?.("change", syncEnabled);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("rpg-cursor-active", enabled && mode !== "text");
    return () => document.body.classList.remove("rpg-cursor-active");
  }, [enabled, mode]);

  useEffect(() => {
    if (!enabled) return undefined;

    let rafId = 0;

    function updateTransforms() {
      const p = posRef.current;
      if (reduceMotion) {
        p.rx = p.x;
        p.ry = p.y;
      } else {
        p.rx += (p.x - p.rx) * 0.22;
        p.ry += (p.y - p.ry) * 0.22;
      }

      if (bladeRef.current) {
        bladeRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.rx.toFixed(1)}px, ${p.ry.toFixed(1)}px, 0)`;
      }
      rafId = window.requestAnimationFrame(updateTransforms);
    }

    function handleMove(event) {
      posRef.current.x = event.clientX;
      posRef.current.y = event.clientY;
      if (posRef.current.rx < 0) {
        posRef.current.rx = event.clientX;
        posRef.current.ry = event.clientY;
      }
      setVisible(true);

      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(TEXT_INPUT_SELECTOR)) {
        setMode("text");
      } else if (target?.closest(INTERACTIVE_SELECTOR)) {
        setMode("pointer");
      } else {
        setMode("default");
      }
    }

    function handleDown() {
      setPressed(true);
    }

    function handleUp() {
      setPressed(false);
    }

    function handleLeave() {
      setVisible(false);
      setPressed(false);
    }

    rafId = window.requestAnimationFrame(updateTransforms);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, reduceMotion]);

  if (!enabled || mode === "text") return null;

  const isVisibleClass = visible ? " is-visible" : "";
  const isPointerClass = mode === "pointer" ? " is-pointer" : "";
  const isPressedClass = pressed ? " is-pressed" : "";

  return (
    <div className="rpg-cursor-layer" aria-hidden="true">
      {/* Spring-lagged Arcane Gold Reticle Ring */}
      <div
        ref={ringRef}
        className={`rpg-cursor-ring${isVisibleClass}${isPointerClass}${isPressedClass}`}
      >
        <span className="rpg-cursor-ring__frame"></span>
      </div>

      {/* Zero-lag Forged Gold Blade Cursor (hotspot at 0,0) */}
      <div
        ref={bladeRef}
        className={`rpg-cursor-blade${isVisibleClass}${isPointerClass}${isPressedClass}`}
      >
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <defs>
            <linearGradient id="rpgBladeGold" x1="2" y1="2" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF5D8" />
              <stop offset="55%" stopColor="#D8BE89" />
              <stop offset="100%" stopColor="#8A6E3B" />
            </linearGradient>
          </defs>
          <path
            d="M2.2 2.2L9.8 21.5L13.2 14.5L20.5 11.2L2.2 2.2Z"
            fill="url(#rpgBladeGold)"
            stroke="#0E1015"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M2.5 2.5L13.1 14.4" stroke="#FFF9EA" strokeWidth="0.9" opacity="0.8" />
          <circle cx="11.8" cy="13.2" r="1.5" fill="#DF3329" />
        </svg>
      </div>
    </div>
  );
}
