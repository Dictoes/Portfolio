import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import projects from "../../data/projects.json";
import { assetUrl } from "../../utils/assetUrl.js";

const QUEST_REWARDS = {
  "EchoRelay: Frostbound": "ECHO FUSION XP",
  SkillRoot: "LEARNING PATH XP",
  Herin: "STUDENT WORKSPACE XP",
  Stillwell: "WELLBEING SANCTUM XP",
  PalDo: "AI STUDY ENGINE XP",
  JNOTALY: "SOLO STUDY HUB XP",
  "Developer Portfolio v1.0": "CLASSIC RPG EDITION XP",
  TULAY: "STARTUP IDEATHON PROTOTYPE XP",
  ParkMe: "DJANGO FULL-STACK XP",
  CampusConnect: "CAMPUS PORTAL XP",
  "Connect Forum": "COMMUNITY FORUM XP",
  "Student Progress Lab": "DASHBOARD UI XP",
  "Task Queue Simulator": "QUEUE SCHEDULING XP",
  "Color Sequence Lab": "REACT PUZZLE XP",
  Stratagem: "TEAM GAME DEVELOPMENT XP",
  VaultByte: "ANDROID DEVELOPMENT XP",
  Patutim: "GAME SYSTEMS XP",
  "Room Management System": "BACKEND DEVELOPMENT XP",
  "Book Management System": "DATABASE DEVELOPMENT XP",
  "GUI Calculator": "JAVA GUI XP",
  "GUI Vending Machine": "FIRST GUI QUEST XP",
  "Networking Projects": "NETWORKING XP",
};

const PROJECT_FILTERS = [
  { key: "ALL", label: "ALL" },
  { key: "LIVE APPS", label: "LIVE APPS" },
  { key: "WEB & AI", label: "WEB & AI" },
  { key: "GAMES & MOBILE", label: "GAMES & MOBILE" },
  { key: "SYSTEMS", label: "SYSTEMS" },
];

function matchesProjectFilter(project, filter) {
  if (filter === "ALL") return true;
  if (filter === "LIVE APPS") return Boolean(project.demo && project.demo !== "#");
  return project.category === filter;
}

function questMeta(project) {
  const isHard = project.technologies.length >= 3;
  return {
    objective: project.description.split(".")[0],
    difficulty: isHard ? "HARD" : "MEDIUM",
    stars: isHard ? "◆◆◆" : "◆◆◇",
    reward: QUEST_REWARDS[project.name] || "DEVELOPER XP",
  };
}

function demoLabel(url) {
  return url && url.includes("figma.com/proto") ? "OPEN PROTOTYPE ↗" : "VISIT WEBSITE ↗";
}

function ProjectDetail({ project, onClose }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = Boolean(project.image) && !imageFailed;
  const meta = questMeta(project);

  useEffect(() => {
    setImageFailed(false);
  }, [project]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        event.stopPropagation();
        event.preventDefault();
        onClose();
      }
    }
    window.addEventListener("keydown", handleEscape, true);
    return () => window.removeEventListener("keydown", handleEscape, true);
  }, [onClose]);

  return (
    <div className="project-detail-backdrop" role="presentation" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <article className="project-detail rpg-panel" role="dialog" aria-modal="true" aria-labelledby="project-detail-title">
        <button type="button" className="project-detail__close" aria-label="Close project details" onClick={onClose}>×</button>
        <p className="rpg-eyebrow">
          GUILD QUEST TOME &nbsp;&middot;&nbsp; {meta.stars}
          {project.category ? ` · ${project.category}` : ""}
        </p>
        <h3 id="project-detail-title">{project.name}</h3>
        {project.role && <p className="project-detail__role">{project.role}</p>}
        {hasImage && (
          <div className="project-detail__image">
            <img src={assetUrl(project.image)} alt={`${project.name} screenshot`} onError={() => setImageFailed(true)} />
          </div>
        )}
        <dl className="project-detail__quest-meta">
          <div><dt>STATUS</dt><dd>{project.status === "COMPLETED" ? "QUEST COMPLETE" : project.status}</dd></div>
          <div><dt>DIFFICULTY</dt><dd>{meta.difficulty}</dd></div>
          <div><dt>REWARD</dt><dd>{meta.reward}</dd></div>
        </dl>
        <p className="project-detail__desc">{project.description}</p>
        {Array.isArray(project.highlights) && project.highlights.length > 0 && (
          <div className="project-detail__highlights">
            <h4>ROLE &amp; KEY HIGHLIGHTS</h4>
            <ul>
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        )}
        <h4>LANGUAGES &amp; TOOLS</h4>
        <div className="rpg-rune-tags">
          {project.technologies.map((technology) => <span className="rpg-rune-tag" key={technology}>{technology}</span>)}
        </div>
        <div className="project-card__links">
          {project.github && project.github !== "#" && <a className="rpg-gold-btn" href={project.github} target="_blank" rel="noopener noreferrer">SOURCE CODE</a>}
          {project.demo && project.demo !== "#" && <a className="rpg-gold-btn" href={project.demo} target="_blank" rel="noopener noreferrer">{demoLabel(project.demo)}</a>}
        </div>
      </article>
    </div>
  );
}

function ProjectDevicePreview({ project, view, imageFailed, onImageError, onOpen, onHover }) {
  const isPhone = view === "phone";
  const imagePath = isPhone
    ? project.mobileImage
    : project.desktopImage || project.image;
  const hasImage = Boolean(imagePath) && !imageFailed;

  return (
    <button
      type="button"
      className={`rpg-project-device rpg-project-device--${view}`}
      aria-label={`Open ${project.name} details from ${isPhone ? "phone" : "desktop"} preview`}
      onMouseEnter={onHover}
      onClick={onOpen}
    >
      <span className="rpg-project-device__screen">
        {hasImage ? (
          <img src={assetUrl(imagePath)} alt="" onError={onImageError} />
        ) : (
          <span className="rpg-project-device__placeholder" aria-hidden="true">
            <span className="rpg-project-device__placeholder-kicker">
              {isPhone ? "MOBILE PREVIEW" : "PROJECT PREVIEW"}
            </span>
            <span className="rpg-project-device__placeholder-title">{project.name}</span>
            <span className="rpg-project-device__placeholder-tech">
              {isPhone && !project.mobileImage
                ? "Mobile screenshot needed"
                : project.technologies.slice(0, 2).join(" · ")}
            </span>
          </span>
        )}
        <span className="rpg-project-device__foil" aria-hidden="true"></span>
      </span>
      {view === "desktop" && <span className="rpg-project-device__stand" aria-hidden="true"></span>}
      {isPhone && <span className="rpg-project-device__speaker" aria-hidden="true"></span>}
    </button>
  );
}

function ProjectScreenshotPreview({ project, imageFailed, onImageError, onOpen, onHover }) {
  const hasImage = Boolean(project.image) && !imageFailed;

  return (
    <button
      type="button"
      className="rpg-project-screenshot"
      aria-label={`Open ${project.name} details from screenshot`}
      onMouseEnter={onHover}
      onClick={onOpen}
    >
      {hasImage ? (
        <img src={assetUrl(project.image)} alt="" onError={onImageError} />
      ) : (
        <span className="rpg-project-screenshot__placeholder" aria-hidden="true">
          <span className="rpg-project-device__placeholder-kicker">PROJECT SCREENSHOT</span>
          <span className="rpg-project-device__placeholder-title">{project.name}</span>
          <span className="rpg-project-device__placeholder-tech">
            {project.technologies.slice(0, 2).join(" · ")}
          </span>
        </span>
      )}
    </button>
  );
}

export default function ProjectsScreen() {
  const { currentScreen, settingsOpen, reduceMotion, playSound, showScreen, focusedProject, clearFocusedProject } = useApp();
  const [filter, setFilter] = useState("ALL");
  const [selectedName, setSelectedName] = useState(projects[0].name);
  const [modalProject, setModalProject] = useState(null);
  const [previewFailures, setPreviewFailures] = useState({});
  const previewRef = useRef(null);

  const filterCounts = useMemo(
    () =>
      Object.fromEntries(
        PROJECT_FILTERS.map((item) => [
          item.key,
          projects.filter((project) => matchesProjectFilter(project, item.key)).length,
        ])
      ),
    []
  );

  const visibleProjects = useMemo(
    () => projects.filter((project) => matchesProjectFilter(project, filter)),
    [filter]
  );

  const activeIndex = useMemo(() => {
    const idx = visibleProjects.findIndex((project) => project.name === selectedName);
    return idx >= 0 ? idx : 0;
  }, [visibleProjects, selectedName]);

  const activeProject = visibleProjects[activeIndex] || visibleProjects[0] || projects[0];
  const activeMeta = questMeta(activeProject);
  const hasLiveDemo = Boolean(activeProject.demo && activeProject.demo !== "#");
  const hasScreenshot = Boolean(activeProject.image);
  const hasPhoneOnlyPreview =
    !hasLiveDemo &&
    activeProject.technologies.includes("Android") &&
    Boolean(activeProject.mobileImage);
  const hasLongTitleWord = activeProject.name.split(/\s+/).some((word) => word.length > 12);

  useEffect(() => {
    if (!focusedProject) return;
    setFilter("ALL");
    setSelectedName(focusedProject);
    setPreviewFailures({});
    clearFocusedProject();
  }, [focusedProject, clearFocusedProject]);

  useEffect(() => {
    if (!visibleProjects.some((project) => project.name === selectedName) && visibleProjects[0]) {
      setSelectedName(visibleProjects[0].name);
      setPreviewFailures({});
    }
  }, [visibleProjects, selectedName]);

  useEffect(() => {
    if (previewRef.current) {
      previewRef.current.style.setProperty("--rx", "0deg");
      previewRef.current.style.setProperty("--ry", "0deg");
      previewRef.current.style.setProperty("--gx", "50%");
      previewRef.current.style.setProperty("--gy", "38%");
    }
  }, [reduceMotion, activeProject.name]);

  function cycleFilter(dir) {
    playSound("click");
    const idx = PROJECT_FILTERS.findIndex((item) => item.key === filter);
    const next = PROJECT_FILTERS[(idx + dir + PROJECT_FILTERS.length) % PROJECT_FILTERS.length];
    setFilter(next.key);
  }

  function stepProject(dir) {
    if (!visibleProjects.length) return;
    playSound("select");
    const nextIdx = (activeIndex + dir + visibleProjects.length) % visibleProjects.length;
    setPreviewFailures({});
    setSelectedName(visibleProjects[nextIdx].name);
  }

  useEffect(() => {
    function handleKeydown(event) {
      if (currentScreen !== "projects" || settingsOpen || modalProject) return;
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if (isTyping) return;

      const lower = event.key.toLowerCase();
      if (lower === "z") {
        cycleFilter(-1);
      } else if (lower === "c") {
        cycleFilter(1);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        stepProject(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        stepProject(-1);
      }
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  });

  function handlePreviewMove(event) {
    if (reduceMotion || !previewRef.current) return;
    const rect = previewRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rx = ((0.5 - py) * 9).toFixed(2);
    const ry = ((px - 0.5) * 11).toFixed(2);
    previewRef.current.style.setProperty("--rx", `${rx}deg`);
    previewRef.current.style.setProperty("--ry", `${ry}deg`);
    previewRef.current.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    previewRef.current.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  }

  function handlePreviewLeave() {
    if (!previewRef.current) return;
    previewRef.current.style.setProperty("--rx", "0deg");
    previewRef.current.style.setProperty("--ry", "0deg");
    previewRef.current.style.setProperty("--gx", "50%");
    previewRef.current.style.setProperty("--gy", "38%");
  }

  function selectQuest(project) {
    playSound("select");
    setPreviewFailures({});
    setSelectedName(project.name);
  }

  return (
    <div className="rpg-page-wrap">
      {/* Sub-navigation: Category Filters */}
      <div className="rpg-subnav" role="tablist" aria-label="Filter project bounties">
        <button
          type="button"
          className="rpg-keycap-btn rpg-keycap-btn--sm"
          title="Previous category (Z)"
          aria-label="Previous project filter"
          onClick={() => cycleFilter(-1)}
        >
          Z
        </button>

        {PROJECT_FILTERS.map((item, idx) => {
          const isActive = filter === item.key;
          return (
            <span className="rpg-subnav__entry" key={item.key}>
              {idx > 0 && <span className="rpg-topnav__sep" aria-hidden="true">◆</span>}
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`rpg-subtab${isActive ? " is-active" : ""}`}
                onMouseEnter={() => playSound("hover")}
                onClick={() => {
                  playSound("click");
                  setFilter(item.key);
                }}
              >
                {item.label} ({filterCounts[item.key] || 0})
              </button>
            </span>
          );
        })}

        <button
          type="button"
          className="rpg-keycap-btn rpg-keycap-btn--sm"
          title="Next category (C)"
          aria-label="Next project filter"
          onClick={() => cycleFilter(1)}
        >
          C
        </button>
      </div>

      <div className="rpg-codex-layout">
        {/* LEFT SHOWCASE: Selected Quest Briefing */}
        <section className="rpg-codex-showcase" aria-live="polite">
          <div className="rpg-codex-showcase__anim" key={activeProject.name}>
            <div className={`rpg-project-showcase${!hasLiveDemo && !hasScreenshot ? " rpg-project-showcase--text-only" : ""}`}>
              <div className={`rpg-project-copy${hasLongTitleWord ? " rpg-project-copy--long-title" : ""}`}>
                <p className="rpg-eyebrow">
                  QUEST #{String(projects.indexOf(activeProject) + 1).padStart(3, "0")} &nbsp;&middot;&nbsp; {activeMeta.difficulty} &nbsp;&middot;&nbsp; {activeProject.status}
                </p>
                <h2 className="rpg-hero-title">{activeProject.name}</h2>
                {activeProject.role && <p className="rpg-meta-line">{activeProject.role}</p>}

                <p className="rpg-lore-summary">{activeProject.description}</p>

                <div className="rpg-rune-tags" aria-label="Technologies used">
                  {activeProject.technologies.map((tech) => (
                    <span className="rpg-rune-tag" key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              {(hasLiveDemo || hasPhoneOnlyPreview || hasScreenshot) && (
                <div className="rpg-project-preview-wrap">
                  {hasLiveDemo ? (
                    <div
                      ref={previewRef}
                      className="rpg-project-device-stage"
                      onPointerMove={handlePreviewMove}
                      onPointerLeave={handlePreviewLeave}
                    >
                      {["desktop", "phone"].map((view) => (
                        <ProjectDevicePreview
                          key={view}
                          project={activeProject}
                          view={view}
                          imageFailed={Boolean(previewFailures[view])}
                          onImageError={() => setPreviewFailures((failures) => ({ ...failures, [view]: true }))}
                          onHover={() => playSound("hover")}
                          onOpen={() => {
                            playSound("select");
                            setModalProject(activeProject);
                          }}
                        />
                      ))}
                    </div>
                    ) : hasPhoneOnlyPreview ? (
                      <div
                        ref={previewRef}
                        className="rpg-project-device-stage rpg-project-device-stage--phone-only"
                        onPointerMove={handlePreviewMove}
                        onPointerLeave={handlePreviewLeave}
                      >
                        <ProjectDevicePreview
                          project={activeProject}
                          view="phone"
                          imageFailed={Boolean(previewFailures.phone)}
                          onImageError={() => setPreviewFailures((failures) => ({ ...failures, phone: true }))}
                          onHover={() => playSound("hover")}
                          onOpen={() => {
                            playSound("select");
                            setModalProject(activeProject);
                          }}
                        />
                      </div>
                  ) : (
                    <ProjectScreenshotPreview
                      project={activeProject}
                      imageFailed={Boolean(previewFailures.screenshot)}
                      onImageError={() => setPreviewFailures((failures) => ({ ...failures, screenshot: true }))}
                      onHover={() => playSound("hover")}
                      onOpen={() => {
                        playSound("select");
                        setModalProject(activeProject);
                      }}
                    />
                  )}
                </div>
              )}

              <div className="rpg-project-showcase__footer">
                <div className="rpg-synergy-box">
                  <strong>Quest Reward:</strong>
                  <p><span>{activeMeta.reward}</span></p>
                </div>

                <div className="rpg-codex-actions">
                  <button
                    type="button"
                    className="rpg-gold-btn"
                    onClick={() => {
                      playSound("select");
                      setModalProject(activeProject);
                    }}
                  >
                    INSPECT FULL BRIEF
                  </button>
                  {activeProject.status === "IN PROGRESS" && (
                    <button
                      type="button"
                      className="rpg-gold-btn"
                      onClick={() => {
                        playSound("select");
                        showScreen("contact");
                      }}
                    >
                      LET&apos;S COLLABORATE
                    </button>
                  )}
                  {activeProject.github && activeProject.github !== "#" && (
                    <a className="rpg-gold-btn rpg-gold-btn--ghost" href={activeProject.github} target="_blank" rel="noopener noreferrer">
                      SOURCE CODE
                    </a>
                  )}
                  {activeProject.demo && activeProject.demo !== "#" && (
                    <a className="rpg-gold-btn" href={activeProject.demo} target="_blank" rel="noopener noreferrer">
                      {demoLabel(activeProject.demo)}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT GOTHIC CODEX LIST */}
        <aside className="rpg-gothic-panel rpg-codex-list-panel" aria-label="Quest directory">
          <h3 className="rpg-socket-heading">
            BOUNTY LEDGER ({visibleProjects.length}
            {filter !== "ALL" ? ` / ${projects.length}` : ""})
          </h3>
          <div className="rpg-codex-list" id="project-grid">
            {visibleProjects.map((project) => {
              const globalIndex = projects.indexOf(project);
              const isSelected = project.name === activeProject.name;
              const meta = questMeta(project);
              const hasLiveDemo = Boolean(project.demo && project.demo !== "#");
              return (
                <button
                  key={project.name}
                  type="button"
                  className={`rpg-codex-item${isSelected ? " is-selected" : ""}`}
                  data-project={project.name}
                  aria-pressed={isSelected}
                  onMouseEnter={() => playSound("hover")}
                  onClick={() => selectQuest(project)}
                >
                  <span className="rpg-codex-item__num">{String(globalIndex + 1).padStart(2, "0")}</span>
                  <div className="rpg-codex-item__body">
                    <strong>{project.name}</strong>
                    <small>{project.technologies.join(" · ")}</small>
                  </div>
                  {hasLiveDemo && <span className="rpg-codex-item__live">LIVE</span>}
                  <span className="rpg-codex-item__meta">{meta.stars}</span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {modalProject && (
        <ProjectDetail
          project={modalProject}
          onClose={() => {
            playSound("click");
            setModalProject(null);
          }}
        />
      )}
    </div>
  );
}
