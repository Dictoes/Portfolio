import { useApp } from "../context/AppContext.jsx";

export default function TransitionOverlay() {
  const { transitioning } = useApp();

  return (
    <div
      id="transition-overlay"
      className={`transition-overlay${transitioning ? " is-active" : ""}`}
      aria-hidden="true"
    >
      <div className="transition-veil"></div>
      <div className="transition-crest">◆</div>
    </div>
  );
}
