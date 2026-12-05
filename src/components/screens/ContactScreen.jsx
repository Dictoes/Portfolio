import { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import { assetUrl } from "../../utils/assetUrl.js";

const EMAIL_ADDRESS = "johnbenedictbucao2@gmail.com";
const FORMSPREE_ENDPOINT = ""; // Optional: paste Formspree/Web3Forms URL for direct POST

export default function ContactScreen() {
  const { showScreen, playSound } = useApp();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [dispatchStatus, setDispatchStatus] = useState({ type: "idle", text: "" });

  async function handleCopyEmail() {
    playSound("select");
    try {
      await navigator.clipboard?.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (dispatchStatus.type === "error") {
      setDispatchStatus({ type: "idle", text: "" });
    }
  }

  async function handleDispatchSubmit(event) {
    event.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim() || "Portfolio Quest Inquiry";
    const message = formState.message.trim();

    if (!name || !email || !message) {
      playSound("click");
      setDispatchStatus({
        type: "error",
        text: "Please enter your name, email address, and message before dispatching.",
      });
      return;
    }

    if (FORMSPREE_ENDPOINT) {
      setDispatchStatus({ type: "sending", text: "TRANSMITTING SCROLL..." });
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        playSound("select");
        setFormState({ name: "", email: "", subject: "", message: "" });
        setDispatchStatus({
          type: "sent",
          text: "SCROLL DISPATCHED — MESSAGE RECEIVED IN THE SANCTUM.",
        });
      } catch {
        setDispatchStatus({
          type: "error",
          text: "Direct relay failed. Use the Direct Email or Copy Email actions below.",
        });
      }
      return;
    }

    const formatted = `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard?.writeText(formatted);
    } catch {
      // Clipboard access is optional; mailto still launches below.
    }

    playSound("select");
    const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Sender: ${name} (${email})\n\n${message}`
    )}`;
    window.location.href = mailtoHref;
    setDispatchStatus({
      type: "sent",
      text: "SCROLL DISPATCHED — MAIL CLIENT OPENED & MESSAGE COPIED",
    });
  }

  return (
    <div className="rpg-contact-sanctum">
      <div className="rpg-contact-card">
        <div className="rpg-crest-badge" aria-hidden="true">
          <span>✉</span>
        </div>
        <p className="rpg-eyebrow">MESSENGER SANCTUM</p>
        <h2 className="rpg-section-title">COMMUNICATION TERMINAL</h2>
        <p className="rpg-lore-summary rpg-lore-summary--center">
          Open a channel to discuss software quests, collaborations, or engineering opportunities.
        </p>

        <div className="rpg-online-pill">
          <span className="rpg-online-pill__dot" aria-hidden="true"></span>
          <span>GUILD STATUS: ONLINE · AVAILABLE FOR QUESTS</span>
        </div>

        <div className="rpg-channels">
          <div className="rpg-channel">
            <span className="rpg-channel__label">✉ EMAIL</span>
            <span className="rpg-channel__value">{EMAIL_ADDRESS}</span>
          </div>
          <div className="rpg-channel">
            <span className="rpg-channel__label">⌘ GITHUB</span>
            <span className="rpg-channel__value">https://github.com/Dictoes</span>
          </div>
          <div className="rpg-channel">
            <span className="rpg-channel__label">◆ BASE</span>
            <span className="rpg-channel__value">Minglanilla, Cebu · CIT-U</span>
          </div>
        </div>

        {dispatchStatus.type === "sent" ? (
          <div className="rpg-dispatch-status rpg-dispatch-status--sent" role="status" aria-live="polite">
            <p className="rpg-eyebrow">TRANSMISSION SEALED</p>
            <p className="rpg-dispatch-status__text">{dispatchStatus.text}</p>
            <button
              type="button"
              className="rpg-gold-btn rpg-gold-btn--ghost"
              onClick={() => {
                playSound("click");
                setFormState({ name: "", email: "", subject: "", message: "" });
                setDispatchStatus({ type: "idle", text: "" });
              }}
            >
              COMPOSE ANOTHER
            </button>
          </div>
        ) : (
          <form className="rpg-dispatch-form" onSubmit={handleDispatchSubmit} noValidate>
            <div className="rpg-dispatch-form__head">
              <p className="rpg-eyebrow">IN-APP DISPATCH</p>
              <h3>DISPATCH A SCROLL</h3>
            </div>

            <div className="rpg-dispatch-grid">
              <label className="rpg-field">
                <span className="rpg-field__label">YOUR NAME</span>
                <input
                  type="text"
                  name="name"
                  className="rpg-field__input"
                  placeholder="Recruiter or collaborator name"
                  value={formState.name}
                  onChange={handleFieldChange}
                  required
                />
              </label>

              <label className="rpg-field">
                <span className="rpg-field__label">YOUR EMAIL</span>
                <input
                  type="email"
                  name="email"
                  className="rpg-field__input"
                  placeholder="you@company.com"
                  value={formState.email}
                  onChange={handleFieldChange}
                  required
                />
              </label>
            </div>

            <label className="rpg-field">
              <span className="rpg-field__label">QUEST SUBJECT</span>
              <input
                type="text"
                name="subject"
                className="rpg-field__input"
                placeholder="Internship, Collaboration, or Project Inquiry"
                value={formState.subject}
                onChange={handleFieldChange}
              />
            </label>

            <label className="rpg-field">
              <span className="rpg-field__label">MESSAGE SCROLL</span>
              <textarea
                name="message"
                rows={3}
                className="rpg-field__input rpg-field__textarea"
                placeholder="Write your message here..."
                value={formState.message}
                onChange={handleFieldChange}
                required
              />
            </label>

            {dispatchStatus.type === "error" && (
              <p className="rpg-dispatch-status rpg-dispatch-status--error" role="alert">
                {dispatchStatus.text}
              </p>
            )}

            <button
              type="submit"
              className="rpg-gold-btn rpg-dispatch-submit"
              disabled={dispatchStatus.type === "sending"}
            >
              {dispatchStatus.type === "sending" ? "TRANSMITTING..." : "DISPATCH SCROLL"}
            </button>
          </form>
        )}

        <div className="rpg-contact-actions">
          <button
            type="button"
            className={`rpg-gold-btn${copied ? " is-copied" : ""}`}
            onClick={handleCopyEmail}
          >
            {copied ? "EMAIL COPIED!" : "COPY EMAIL"}
          </button>
          <a
            className="rpg-gold-btn"
            href={assetUrl("assets/John_Benedict_Nacua_Resume.pdf")}
            download="John_Benedict_Nacua_Resume.pdf"
            onClick={() => playSound("select")}
          >
            DOWNLOAD RESUME
          </a>
          <a
            className="rpg-gold-btn"
            id="btn-open-github"
            href="https://github.com/Dictoes"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound("click")}
          >
            OPEN GITHUB
          </a>
          <a
            className="rpg-gold-btn"
            id="btn-send-message"
            href={`mailto:${EMAIL_ADDRESS}`}
            onClick={() => playSound("click")}
          >
            DIRECT EMAIL
          </a>
        </div>

        <button
          type="button"
          className="rpg-gold-btn rpg-gold-btn--ghost rpg-contact-return"
          data-action="return"
          onClick={() => {
            playSound("click");
            showScreen("profile");
          }}
        >
          RETURN TO CHARACTER
        </button>
      </div>
    </div>
  );
}
