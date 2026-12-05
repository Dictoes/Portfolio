import { useApp } from "../context/AppContext.jsx";

const NAV_ITEMS = [
  { target: "profile", label: "CHARACTER" },
  { target: "quests", label: "EXPERIENCE" },
  { target: "projects", label: "PROJECTS" },
  { target: "inventory", label: "SKILLS" },
  { target: "certificates", label: "ACHIEVEMENTS" },
  { target: "contact", label: "CONTACT" },
];

export default function Nav() {
  const { currentScreen, showScreen, playSound } = useApp();

  function cycleTab(direction) {
    const currentIndex = NAV_ITEMS.findIndex((item) => item.target === currentScreen);
    const baseIndex = currentIndex >= 0 ? currentIndex : 0;
    const nextIndex = (baseIndex + direction + NAV_ITEMS.length) % NAV_ITEMS.length;
    showScreen(NAV_ITEMS[nextIndex].target);
  }

  return (
    <nav className="rpg-topnav" aria-label="Portfolio sections">
      <button
        type="button"
        className="rpg-keycap-btn"
        title="Previous tab (Q)"
        aria-label="Previous section"
        onClick={() => cycleTab(-1)}
      >
        Q
      </button>

      <div className="rpg-topnav__tabs">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = currentScreen === item.target;
          return (
            <div className="rpg-topnav__entry" key={item.target}>
              {idx > 0 && <span className="rpg-topnav__sep" aria-hidden="true">◆</span>}
              <button
                type="button"
                className={`rpg-tab${isActive ? " is-active" : ""}`}
                data-target={item.target}
                aria-current={isActive ? "page" : undefined}
                onMouseEnter={() => playSound("hover")}
                onClick={() => showScreen(item.target)}
              >
                <span>{item.label}</span>
                {isActive && <span className="rpg-tab__glow" aria-hidden="true"></span>}
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className="rpg-keycap-btn"
        title="Next tab (E)"
        aria-label="Next section"
        onClick={() => cycleTab(1)}
      >
        E
      </button>
    </nav>
  );
}
