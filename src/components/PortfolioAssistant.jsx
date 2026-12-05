import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import { PORTFOLIO_ASSISTANT_CONTEXT } from "../utils/portfolioAssistantContext.js";
import { assetUrl } from "../utils/assetUrl.js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim() || "";
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() || "";
const MAX_MESSAGE_LENGTH = 1200;
const DRAGON_ICON = assetUrl("assets/xyph-dragon.png");

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  text: "Hello, I'm Xyph AI. Ask me about John's skills, projects, or certificates.",
};

export default function PortfolioAssistant() {
  const { playSound, reduceMotion } = useApp();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [pending, setPending] = useState(false);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const launcherRef = useRef(null);
  const configured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!logRef.current) return;
    logRef.current.scrollTo({
      top: logRef.current.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, pending, reduceMotion]);

  function closeAssistant() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  function handleKeyDown(event) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      closeAssistant();
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || pending || !configured) return;

    const userMessage = { id: crypto.randomUUID(), role: "user", text: message };
    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setPending(true);
    playSound("select");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30_000);

    try {
      const response = await fetch(
        `${SUPABASE_URL.replace(/\/$/, "")}/functions/v1/portfolio-assistant`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            message,
            portfolioContext: PORTFOLIO_ASSISTANT_CONTEXT,
          }),
          signal: controller.signal,
        },
      );

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("The assistant returned an unreadable response. Please try again.");
      }

      if (!response.ok) {
        const errorMessage =
          typeof result?.error === "string"
            ? result.error
            : typeof result?.message === "string"
              ? result.message
              : `The assistant request failed with status ${response.status}.`;
        throw new Error(errorMessage);
      }
      if (typeof result?.answer !== "string" || !result.answer.trim()) {
        throw new Error("The assistant returned an empty answer. Please try again.");
      }

      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "assistant", text: result.answer.trim() },
      ]);
    } catch (error) {
      const text = error instanceof Error && error.name === "AbortError"
        ? "That request took too long. Please try again."
        : error instanceof Error
          ? error.message
          : "The assistant could not be reached. Please try again.";
      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "error", text },
      ]);
    } finally {
      window.clearTimeout(timeout);
      setPending(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div
      className={`portfolio-assistant${open ? " is-open" : ""}`}
      data-portfolio-assistant
      onKeyDown={handleKeyDown}
    >
      {open && (
        <section
          className="portfolio-assistant__panel rpg-panel"
          id="portfolio-assistant-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-assistant-title"
        >
          <div className="portfolio-assistant__ambience" aria-hidden="true">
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
          <header className="portfolio-assistant__header">
            <img className="portfolio-assistant__header-icon" src={DRAGON_ICON} alt="" />
            <div className="portfolio-assistant__heading">
              <h2 id="portfolio-assistant-title">XYPH AI</h2>
              <span className={`portfolio-assistant__status${configured ? "" : " is-setup-required"}`}>
                <i aria-hidden="true"></i> {configured ? "READY TO ASSIST" : "SETUP REQUIRED"}
              </span>
            </div>
            <button
              type="button"
              className="portfolio-assistant__close"
              aria-label="Close Xyph AI"
              onClick={closeAssistant}
            >
              ×
            </button>
          </header>

          <div
            className="portfolio-assistant__messages"
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            aria-label="Assistant conversation"
          >
            {messages.map((item) => (
              <p
                className={`portfolio-assistant__message is-${item.role}`}
                key={item.id}
              >
                {item.text}
              </p>
            ))}
            {!configured && (
              <p className="portfolio-assistant__notice" role="status">
                Add the Supabase URL and publishable key to the Vite environment to enable chat.
              </p>
            )}
            {pending && (
              <p className="portfolio-assistant__message is-assistant" role="status">
                Xyph is consulting the archives…
              </p>
            )}
          </div>

          <form className="portfolio-assistant__form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="portfolio-assistant-input">
              Ask Xyph AI
            </label>
            <textarea
              id="portfolio-assistant-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about skills, projects, or experience…"
              maxLength={MAX_MESSAGE_LENGTH}
              rows={2}
              disabled={!configured || pending}
            />
            <div className="portfolio-assistant__form-footer">
              <span>{draft.length}/{MAX_MESSAGE_LENGTH}</span>
              <button
                type="submit"
                className="pixel-btn"
                disabled={!configured || pending || !draft.trim()}
              >
                {pending ? "CONSULTING…" : "SEND"}
              </button>
            </div>
          </form>
          <p className="portfolio-assistant__footnote">
            Answers use public portfolio details only.
          </p>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="portfolio-assistant__launcher"
        aria-expanded={open}
        aria-controls={open ? "portfolio-assistant-panel" : undefined}
        aria-label={open ? "Close Xyph AI" : "Open Xyph AI"}
        onClick={() => {
          playSound("click");
          setOpen((current) => !current);
        }}
      >
        <img className="portfolio-assistant__launcher-icon" src={DRAGON_ICON} alt="" />
      </button>
    </div>
  );
}
