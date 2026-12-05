import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "../../context/AppContext.jsx";
import KnightStage from "../KnightStage.jsx";
import SkillLogo from "../SkillLogo.jsx";
import skills from "../../data/skills.json";
import projects from "../../data/projects.json";
import { INVENTORY_ITEMS } from "../../data/inventory.js";

const POWERS_ROWS = [
  ["HTML", "CSS", "JAVASCRIPT"],
  ["REACT", "TAILWIND", "PYTHON"],
  ["JAVA / KOTLIN", "SPRING BOOT", "PHP / MYSQL"],
  ["SQL", "LIBGDX", "C"],
];

const BLESSINGS_ROWS = [
  ["SUPABASE", "VERCEL", "GIT"],
  ["FIGMA", "CANVA", "FILMORA"],
  ["PC HARDWARE", "NETWORK CABLING"],
];

const ORACLES_ROWS = [
  ["GEMINI", "CHATGPT", "CLAUDE"],
  ["GROK", "DEEPSEEK", "COPILOT"],
];

const TREE_WIDTH = 1140;
const TREE_HEIGHT = 860;

const CONSTELLATION_NODES = {
  DEVELOPER:         { x: 78,   y: 390, tier: 0, branch: "core",     keystone: true },
  FIGMA:             { x: 440,  y: 58,  tier: 3, branch: "creative" },
  CANVA:             { x: 610,  y: 58,  tier: 4, branch: "creative" },
  FILMORA:           { x: 780,  y: 58,  tier: 5, branch: "creative" },
  HTML:              { x: 215,  y: 240, tier: 1, branch: "web" },
  CSS:               { x: 355,  y: 240, tier: 2, branch: "web" },
  JAVASCRIPT:        { x: 495,  y: 240, tier: 3, branch: "web" },
  REACT:             { x: 675,  y: 160, tier: 4, branch: "web" },
  TAILWIND:          { x: 855,  y: 160, tier: 5, branch: "web" },
  "PHP / MYSQL":     { x: 675,  y: 270, tier: 4, branch: "web" },
  SQL:               { x: 855,  y: 270, tier: 5, branch: "web" },
  PYTHON:            { x: 1035, y: 270, tier: 6, branch: "web" },
  "JAVA / KOTLIN":   { x: 675,  y: 382, tier: 4, branch: "web" },
  "SPRING BOOT":     { x: 865,  y: 382, tier: 5, branch: "web" },
  LIBGDX:            { x: 865,  y: 492, tier: 5, branch: "web" },
  C:                 { x: 215,  y: 512, tier: 1, branch: "systems" },
  "PC HARDWARE":     { x: 385,  y: 512, tier: 2, branch: "systems" },
  "NETWORK CABLING": { x: 555,  y: 512, tier: 3, branch: "systems" },
  "VS CODE":         { x: 215,  y: 646, tier: 1, branch: "tools" },
  GIT:               { x: 385,  y: 646, tier: 2, branch: "tools" },
  SUPABASE:          { x: 555,  y: 646, tier: 3, branch: "tools" },
  VERCEL:            { x: 725,  y: 646, tier: 4, branch: "tools" },
  COPILOT:           { x: 325,  y: 780, tier: 2, branch: "oracles" },
  CLAUDE:            { x: 465,  y: 780, tier: 3, branch: "oracles" },
  GEMINI:            { x: 605,  y: 780, tier: 4, branch: "oracles" },
  CHATGPT:           { x: 745,  y: 780, tier: 5, branch: "oracles" },
  DEEPSEEK:          { x: 885,  y: 780, tier: 6, branch: "oracles" },
  GROK:              { x: 1025, y: 780, tier: 7, branch: "oracles" },
};

const CONSTELLATION_EDGES = [
  { from: "DEVELOPER", to: "HTML", branch: "web" },
  { from: "HTML", to: "CSS", branch: "web" },
  { from: "CSS", to: "JAVASCRIPT", branch: "web" },
  { from: "CSS", to: "FIGMA", branch: "creative" },
  { from: "FIGMA", to: "CANVA", branch: "creative" },
  { from: "CANVA", to: "FILMORA", branch: "creative" },
  { from: "JAVASCRIPT", to: "REACT", branch: "web" },
  { from: "REACT", to: "TAILWIND", branch: "web" },
  { from: "JAVASCRIPT", to: "PHP / MYSQL", branch: "web" },
  { from: "PHP / MYSQL", to: "SQL", branch: "web" },
  { from: "SQL", to: "PYTHON", branch: "web" },
  { from: "JAVASCRIPT", to: "JAVA / KOTLIN", branch: "web" },
  { from: "JAVA / KOTLIN", to: "SPRING BOOT", branch: "web" },
  { from: "JAVA / KOTLIN", to: "LIBGDX", branch: "web" },
  { from: "DEVELOPER", to: "C", branch: "systems" },
  { from: "C", to: "PC HARDWARE", branch: "systems" },
  { from: "PC HARDWARE", to: "NETWORK CABLING", branch: "systems" },
  { from: "DEVELOPER", to: "VS CODE", branch: "tools" },
  { from: "VS CODE", to: "GIT", branch: "tools" },
  { from: "GIT", to: "SUPABASE", branch: "tools" },
  { from: "SUPABASE", to: "VERCEL", branch: "tools" },
  { from: "VS CODE", to: "COPILOT", branch: "oracles" },
  { from: "COPILOT", to: "CLAUDE", branch: "oracles" },
  { from: "CLAUDE", to: "GEMINI", branch: "oracles" },
  { from: "GEMINI", to: "CHATGPT", branch: "oracles" },
  { from: "CHATGPT", to: "DEEPSEEK", branch: "oracles" },
  { from: "DEEPSEEK", to: "GROK", branch: "oracles" },
];

const TREE_BRANCHES = [
  { key: "ALL",      label: "ALL PATHS",      accent: "gold",    nodes: [] },
  { key: "web",      label: "WEB & APPS",     accent: "crimson", nodes: ["HTML", "CSS", "JAVASCRIPT", "REACT", "TAILWIND", "PHP / MYSQL", "SQL", "PYTHON", "JAVA / KOTLIN", "SPRING BOOT", "LIBGDX"] },
  { key: "creative", label: "CREATIVE ARTS",  accent: "gold",    nodes: ["FIGMA", "CANVA", "FILMORA"] },
  { key: "systems",  label: "SYSTEMS & NET",  accent: "cyan",    nodes: ["C", "PC HARDWARE", "NETWORK CABLING"] },
  { key: "tools",    label: "CLOUD & FORGE",  accent: "emerald", nodes: ["VS CODE", "GIT", "SUPABASE", "VERCEL"] },
  { key: "oracles",  label: "ARCANE ORACLES", accent: "violet",  nodes: ["COPILOT", "CLAUDE", "GEMINI", "CHATGPT", "DEEPSEEK", "GROK"] },
];

const BRANCH_LABELS = [
  { label: "CREATIVE ARTS",      x: 245, y: 28,  branch: "creative" },
  { label: "WEB & APPS",         x: 215, y: 120, branch: "web" },
  { label: "SYSTEMS & HARDWARE", x: 215, y: 446, branch: "systems" },
  { label: "CLOUD & FORGE",      x: 215, y: 580, branch: "tools" },
  { label: "ARCANE ORACLES",     x: 245, y: 714, branch: "oracles" },
];

const INVENTORY_CATEGORIES = ["ALL", "LANGUAGES", "FRAMEWORKS", "DESIGN", "TOOLS", "ORACLES"];
const MIN_TREE_ZOOM = 0.65;
const MAX_TREE_ZOOM = 1.8;
const TREE_ZOOM_STEP = 0.15;

function getLineage(targetName) {
  const parentByNode = Object.fromEntries(CONSTELLATION_EDGES.map((e) => [e.to, e.from]));
  const edges = [];
  const nodes = new Set();
  let current = targetName;
  while (current) {
    nodes.add(current);
    const parent = parentByNode[current];
    if (!parent) break;
    edges.unshift(`${parent}-${current}`);
    current = parent;
  }
  return { edges, nodes, parent: parentByNode[targetName] || null };
}

function getChildren(nodeName) {
  return CONSTELLATION_EDGES.filter((e) => e.from === nodeName).map((e) => e.to);
}

/** Chamfered 45-degree RPG constellation conduit connecting node centers */
function constellationPath(fromName, toName) {
  const a = CONSTELLATION_NODES[fromName];
  const b = CONSTELLATION_NODES[toName];
  if (!a || !b) return "";
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (Math.abs(dy) < 4 || Math.abs(dx) < 4) {
    return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  }
  const diag = Math.min(Math.abs(dx) * 0.45, Math.abs(dy));
  const midX1 = a.x + Math.sign(dx) * 32;
  const midX2 = midX1 + Math.sign(dx) * diag;
  return `M ${a.x} ${a.y} L ${midX1} ${a.y} L ${midX2} ${b.y} L ${b.x} ${b.y}`;
}

const RELATED_TECHNOLOGY = {
  HTML: ["HTML5", "Semantic DOM", "Accessibility"],
  CSS: ["Responsive Grid", "Animations", "Custom Tokens"],
  JAVASCRIPT: ["ES6+", "Event Systems", "React State"],
  REACT: ["Hooks & Context", "SPA Architecture", "Vite"],
  TAILWIND: ["Utility Tokens", "Responsive UI", "Dark Mode"],
  PYTHON: ["Django 5", "Pandas", "Machine Learning"],
  "SPRING BOOT": ["Java REST", "Controllers", "Services"],
  "PHP / MYSQL": ["PHP", "MySQL", "Relational Queries"],
  SQL: ["MySQL", "PostgreSQL", "SQLite"],
  "JAVA / KOTLIN": ["Java", "Kotlin", "Android SDK"],
  LIBGDX: ["Java", "2D Game Loop", "Sprite Rendering"],
  C: ["Procedural C", "Memory & Logic", "Algorithms"],
  SUPABASE: ["Postgres DB", "Auth", "Real-Time Sync"],
  VERCEL: ["CI Deploys", "Edge Hosting", "Preview URLs"],
  FIGMA: ["UI/UX Wireframes", "Component Systems"],
  CANVA: ["Typography", "Brand Graphics"],
  FILMORA: ["Video Cuts", "Motion & Audio"],
  "PC HARDWARE": ["Desktop Assembly", "280h Diagnostics"],
  "NETWORK CABLING": ["Ethernet RJ45", "Cisco IOS", "Packet Tracer"],
  "VS CODE": ["IDE Extensions", "Debugging", "Workflow"],
  GIT: ["Branching", "Version Control"],
  GEMINI: ["Astral Oracle", "Multimodal", "Architecture"],
  CHATGPT: ["Tome Sage", "Specs & Logic", "Debugging"],
  CLAUDE: ["Deep Weaver", "Refactors", "Codebase Reasoning"],
  GROK: ["Void Seer", "Rapid Lookups", "Perspective"],
  DEEPSEEK: ["Abyssal Scholar", "Algorithms", "Verification"],
  COPILOT: ["VS Code Familiar", "Inline Forge", "Autocomplete"],
};

const SKILL_PROGRESSION = {
  DEVELOPER: { state: "ROOT KEYSTONE", next: "HTML + C + VS CODE" },
  HTML: { state: "EQUIPPED", next: "CSS" },
  CSS: { state: "EQUIPPED", next: "JAVASCRIPT + FIGMA" },
  JAVASCRIPT: { state: "EQUIPPED", next: "REACT + PHP / MYSQL" },
  REACT: { state: "EQUIPPED", next: "TAILWIND + SUPABASE" },
  TAILWIND: { state: "EQUIPPED", next: "DESIGN SYSTEMS" },
  PYTHON: { state: "EQUIPPED", next: "DJANGO + AI / DATA" },
  "SPRING BOOT": { state: "EQUIPPED", next: "ENTERPRISE JAVA" },
  "PHP / MYSQL": { state: "EQUIPPED", next: "SQL" },
  SQL: { state: "EQUIPPED", next: "DATABASE MASTERY" },
  SUPABASE: { state: "EQUIPPED", next: "VERCEL DEPLOYMENT" },
  VERCEL: { state: "EQUIPPED", next: "CLOUD MASTERY" },
  FIGMA: { state: "EQUIPPED", next: "CANVA" },
  CANVA: { state: "EQUIPPED", next: "FILMORA" },
  FILMORA: { state: "EQUIPPED", next: "CREATIVE MASTERY" },
  C: { state: "EQUIPPED", next: "PC HARDWARE" },
  "PC HARDWARE": { state: "EQUIPPED", next: "NETWORK CABLING" },
  "NETWORK CABLING": { state: "EQUIPPED", next: "INFRASTRUCTURE MASTERY" },
  "JAVA / KOTLIN": { state: "EQUIPPED", next: "SPRING BOOT + LIBGDX" },
  LIBGDX: { state: "EQUIPPED", next: "2D GAME MASTERY" },
  "VS CODE": { state: "EQUIPPED", next: "COPILOT + GIT" },
  GIT: { state: "EQUIPPED", next: "WORKFLOW MASTERY" },
  GEMINI: { state: "SUMMONED", next: "MULTIMODAL SYNTHESIS" },
  CHATGPT: { state: "SUMMONED", next: "RAPID IDEATION" },
  CLAUDE: { state: "SUMMONED", next: "DEEP ARCHITECTURE" },
  GROK: { state: "SUMMONED", next: "SWIFT RECON" },
  DEEPSEEK: { state: "SUMMONED", next: "ALGORITHMIC LOGIC" },
  COPILOT: { state: "ATTUNED IN VSCODE", next: "INLINE FORGE" },
};

function normalize(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function findSkill(name) {
  if (name === "DEVELOPER") {
    return {
      name: "DEVELOPER",
      displayName: "John Benedict B. Nacua",
      category: "Core Keystone",
      level: 100,
      experience: "LV. 21 WARDEN",
      description: "Foundational engineering mindset uniting web craft, application systems, hardware assembly, and creative design.",
    };
  }
  const existingSkill = skills.find((skill) => skill.name === name);
  if (existingSkill) return existingSkill;
  const inventorySkill = INVENTORY_ITEMS.find((item) => normalize(item.label) === normalize(name));
  return {
    name,
    category: "Tools & Workflow",
    level: 80,
    description: inventorySkill?.desc || "Core engineering workflow mastery.",
  };
}

function projectsForSkill(skillName) {
  if (skillName === "VERCEL") {
    return projects
      .filter((project) => project.demo && project.demo.includes("vercel.app"))
      .map((project) => project.name);
  }
  const aliases = {
    CSS: ["css", "tailwind"],
    REACT: ["react"],
    PYTHON: ["python", "django"],
    SUPABASE: ["supabase"],
    FIGMA: ["figma"],
    "JAVA / KOTLIN": ["java", "kotlin"],
    "PHP / MYSQL": ["php", "mysql"],
    TAILWIND: ["tailwind"],
    SQL: ["sql", "mysql", "postgresql", "sqlite"],
    "SPRING BOOT": ["spring"],
    GEMINI: ["ai"],
    CHATGPT: ["ai"],
    CLAUDE: ["ai"],
    GROK: ["ai"],
    DEEPSEEK: ["ai"],
    COPILOT: ["ai"],
    "PC HARDWARE": ["hardware"],
    "NETWORK CABLING": ["cisco", "packet tracer"],
  };
  const terms = aliases[skillName] || [skillName];
  return projects
    .filter((project) =>
      project.technologies.some((technology) =>
        terms.some((term) => normalize(technology).includes(normalize(term)))
      )
    )
    .map((project) => project.name);
}

function TeardropSocketRow({ names, selectedName, onSelect, onHover }) {
  return (
    <div className="rpg-socket-row">
      {names.map((name) => {
        const skill = findSkill(name);
        const isSelected = selectedName === name;
        return (
          <button
            key={name}
            type="button"
            className={`rpg-teardrop-btn${isSelected ? " is-selected" : ""}`}
            aria-pressed={isSelected}
            aria-label={`${name} (${skill.category}, ${skill.level}%)`}
            title={`${name} · ${skill.level}%`}
            onMouseEnter={() => onHover?.()}
            onClick={() => onSelect(name)}
          >
            {isSelected && <span className="rpg-socket-chevron rpg-socket-chevron--l" aria-hidden="true">‹</span>}
            <span className="rpg-teardrop rpg-teardrop--logo-socket">
              <span className="rpg-teardrop__inner">
                <span className="rpg-teardrop__logo">
                  <SkillLogo name={name} size={30} />
                </span>
              </span>
            </span>
            {isSelected && <span className="rpg-socket-chevron rpg-socket-chevron--r" aria-hidden="true">›</span>}
            {isSelected && <span className="rpg-socket-pips" aria-hidden="true">❖</span>}
            <span className="rpg-socket-caption">{name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function InventoryScreen() {
  const { currentScreen, settingsOpen, reduceMotion, playSound, openProject } = useApp();
  const [subTab, setSubTab] = useState("ABILITIES");
  const [treeOpen, setTreeOpen] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get("tree") === "1";
    } catch {
      return false;
    }
  });
  const [selectedName, setSelectedName] = useState("JAVASCRIPT");
  const [branchFilter, setBranchFilter] = useState("ALL");
  const [mobileTreeMode, setMobileTreeMode] = useState("ladder"); // "ladder" | "map"
  const [unmasked, setUnmasked] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get("unmask") === "1";
    } catch {
      return false;
    }
  });
  const [inventoryCategory, setInventoryCategory] = useState("ALL");
  const [treeZoom, setTreeZoom] = useState(1);
  const [pathAnimationKey, setPathAnimationKey] = useState(0);
  const [hoveredName, setHoveredName] = useState(null);
  const [isDraggingTree, setIsDraggingTree] = useState(false);

  const treeMapRef = useRef(null);
  const dragStateRef = useRef({ active: false, moved: false, startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0 });

  const selectedSkill = useMemo(() => findSkill(selectedName), [selectedName]);
  const selectedProjects = useMemo(() => projectsForSkill(selectedName), [selectedName]);
  const selectedProgression = SKILL_PROGRESSION[selectedName] || { state: "EQUIPPED", next: "MASTERY" };
  const skillRank = Math.max(1, Math.round((Number(selectedSkill.level) || 0) / 20));

  const activeLineage = useMemo(() => getLineage(selectedName), [selectedName]);
  const hoverLineage = useMemo(() => (hoveredName ? getLineage(hoveredName) : { edges: [], nodes: new Set() }), [hoveredName]);
  const activeEdgesSet = useMemo(() => new Set(activeLineage.edges), [activeLineage]);
  const hoverEdgesSet = useMemo(() => new Set(hoverLineage.edges), [hoverLineage]);
  const childNodes = useMemo(() => getChildren(selectedName), [selectedName]);

  const visibleInventory = useMemo(
    () => (inventoryCategory === "ALL" ? INVENTORY_ITEMS : INVENTORY_ITEMS.filter((item) => item.category === inventoryCategory)),
    [inventoryCategory]
  );

  useEffect(() => {
    document.body.classList.toggle("skill-tree-open", currentScreen === "inventory" && treeOpen);
    return () => document.body.classList.remove("skill-tree-open");
  }, [currentScreen, treeOpen]);

  function selectSkill(name) {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    setSelectedName(name);
    setPathAnimationKey((key) => key + 1);
    playSound("select");
  }

  function startTreeDrag(event) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("button")) {
      dragStateRef.current.moved = false;
      return;
    }
    const map = treeMapRef.current;
    if (!map) return;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      scrollLeft: map.scrollLeft,
      scrollTop: map.scrollTop,
    };
    if (map.setPointerCapture) map.setPointerCapture(event.pointerId);
    setIsDraggingTree(true);
  }

  function moveTreeDrag(event) {
    const map = treeMapRef.current;
    const drag = dragStateRef.current;
    if (!map || !drag.active) return;
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) drag.moved = true;
    if (!drag.moved) return;
    map.scrollLeft = drag.scrollLeft - deltaX;
    map.scrollTop = drag.scrollTop - deltaY;
    event.preventDefault();
  }

  function endTreeDrag(event) {
    const map = treeMapRef.current;
    if (map?.hasPointerCapture?.(event.pointerId)) map.releasePointerCapture(event.pointerId);
    dragStateRef.current.active = false;
    setIsDraggingTree(false);
  }

  function changeTreeZoom(amount) {
    playSound("click");
    setTreeZoom((z) => Math.min(MAX_TREE_ZOOM, Math.max(MIN_TREE_ZOOM, Number((z + amount).toFixed(2)))));
  }

  function toggleSubTab(nextTab) {
    playSound("click");
    setTreeOpen(false);
    setSubTab(nextTab);
  }

  useEffect(() => {
    function handleKeydown(event) {
      if (currentScreen !== "inventory" || settingsOpen) return;
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if (isTyping) return;
      const lower = event.key.toLowerCase();
      if (lower === "z") {
        toggleSubTab("ABILITIES");
      } else if (lower === "c") {
        toggleSubTab("LOADOUT");
      }
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  });

  const ladderBranches = useMemo(
    () =>
      TREE_BRANCHES.filter((b) => b.key !== "ALL").filter(
        (b) => branchFilter === "ALL" || b.key === branchFilter
      ),
    [branchFilter]
  );

  return (
    <div className={`rpg-skills-screen${reduceMotion ? " skill-tree--reduced" : ""}`}>
      {/* SUB-NAVIGATION BAR */}
      <div className="rpg-subnav" role="tablist" aria-label="Skill views">
        <button
          type="button"
          className="rpg-keycap-btn rpg-keycap-btn--sm"
          aria-label="Abilities view"
          onClick={() => toggleSubTab("ABILITIES")}
        >
          Z
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "ABILITIES" && !treeOpen}
          className={`rpg-subtab${subTab === "ABILITIES" && !treeOpen ? " is-active" : ""}`}
          onClick={() => toggleSubTab("ABILITIES")}
        >
          ABILITIES
        </button>
        <span className="rpg-topnav__sep" aria-hidden="true">◆</span>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === "LOADOUT" && !treeOpen}
          className={`rpg-subtab${subTab === "LOADOUT" && !treeOpen ? " is-active" : ""}`}
          onClick={() => toggleSubTab("LOADOUT")}
        >
          LOADOUT ({INVENTORY_ITEMS.length})
        </button>
        <button
          type="button"
          className="rpg-keycap-btn rpg-keycap-btn--sm"
          aria-label="Loadout view"
          onClick={() => toggleSubTab("LOADOUT")}
        >
          C
        </button>
      </div>

      {/* VIEW 1: RPG CONSTELLATION ABILITY TREE */}
      {treeOpen ? (
        <div className="rpg-tree-view">
          <div className="rpg-tree-view__top">
            <div>
              <p className="rpg-eyebrow">CONSTELLATION PATHS &nbsp;&middot;&nbsp; 5 DISCIPLINES</p>
              <h2 className="rpg-section-title">ABILITY TREE</h2>
            </div>

            <div className="tree-branch-filters" role="group" aria-label="Filter skill branches">
              {TREE_BRANCHES.map((branch) => (
                <button
                  key={branch.key}
                  type="button"
                  className={`tree-branch-pill${branchFilter === branch.key ? " is-active" : ""}`}
                  data-accent={branch.accent}
                  aria-pressed={branchFilter === branch.key}
                  onClick={() => {
                    playSound("click");
                    setBranchFilter(branch.key);
                  }}
                >
                  {branch.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="rpg-gold-btn tree-back-btn"
              onClick={() => {
                playSound("click");
                setTreeOpen(false);
              }}
            >
              ← BACK TO ABILITIES
            </button>
          </div>

          {/* Mobile Mode Switcher (visible on <= 768px) */}
          <div className="tree-mobile-toggle" role="group" aria-label="Mobile tree view mode">
            <button
              type="button"
              className={`tree-branch-pill${mobileTreeMode === "ladder" ? " is-active" : ""}`}
              onClick={() => {
                playSound("click");
                setMobileTreeMode("ladder");
              }}
            >
              BRANCH LADDER
            </button>
            <button
              type="button"
              className={`tree-branch-pill${mobileTreeMode === "map" ? " is-active" : ""}`}
              onClick={() => {
                playSound("click");
                setMobileTreeMode("map");
              }}
            >
              CONSTELLATION MAP
            </button>
          </div>

          {/* DESKTOP + OPT-IN MOBILE PAN/ZOOM CONSTELLATION */}
          <div className={`tree-workspace${mobileTreeMode === "map" ? " is-mobile-map" : ""}`}>
            <section
              className={`skill-tree-map${isDraggingTree ? " is-dragging" : ""}`}
              aria-label="Interactive developer skill constellation. Drag to pan."
              ref={treeMapRef}
              onPointerDown={startTreeDrag}
              onPointerMove={moveTreeDrag}
              onPointerUp={endTreeDrag}
              onPointerCancel={endTreeDrag}
              onPointerLeave={(event) => {
                if (dragStateRef.current.active) moveTreeDrag(event);
              }}
            >
              <div className="skill-tree-zoom" aria-label="Skill tree zoom controls">
                <span>ZOOM</span>
                <button type="button" onClick={() => changeTreeZoom(-TREE_ZOOM_STEP)} aria-label="Zoom out">-</button>
                <output>{Math.round(treeZoom * 100)}%</output>
                <button type="button" onClick={() => changeTreeZoom(TREE_ZOOM_STEP)} aria-label="Zoom in">+</button>
                <button type="button" className="skill-tree-zoom__reset" onClick={() => { playSound("click"); setTreeZoom(1); }}>RESET</button>
              </div>

              <div
                className="skill-tree-canvas-sizer"
                style={{
                  width: Math.round(TREE_WIDTH * treeZoom),
                  height: Math.round(TREE_HEIGHT * treeZoom),
                }}
              >
                <div
                  className="skill-tree-canvas"
                  style={{
                    "--tree-zoom": treeZoom,
                    width: TREE_WIDTH,
                    height: TREE_HEIGHT,
                  }}
                >
                  <div className="tree-stars" aria-hidden="true"></div>

                  <svg
                    className="skill-tree-lines"
                    viewBox={`0 0 ${TREE_WIDTH} ${TREE_HEIGHT}`}
                    aria-hidden="true"
                  >
                    {CONSTELLATION_EDGES.map((edge) => {
                      const edgeId = `${edge.from}-${edge.to}`;
                      const d = constellationPath(edge.from, edge.to);
                      const isOnActivePath = activeEdgesSet.has(edgeId);
                      const isOnHoverPath = hoverEdgesSet.has(edgeId);
                      const isDimmed = branchFilter !== "ALL" && edge.branch !== branchFilter;
                      return (
                        <g key={edgeId} className={isDimmed ? "is-dimmed" : undefined}>
                          <path
                            className={`tree-conduit tree-conduit--base${isOnActivePath ? " is-active" : ""}`}
                            d={d}
                          />
                          {(isOnActivePath || isOnHoverPath) && (
                            <path
                              key={`${edgeId}-${pathAnimationKey}`}
                              className={`tree-conduit tree-conduit--energy${isOnHoverPath && !isOnActivePath ? " is-hover" : ""}`}
                              d={d}
                              pathLength="1"
                            />
                          )}
                        </g>
                      );
                    })}
                  </svg>

                  {BRANCH_LABELS.map((lbl) => {
                    const isDimmed = branchFilter !== "ALL" && lbl.branch !== branchFilter;
                    return (
                      <span
                        key={lbl.label}
                        className={`skill-tree-branch-label${isDimmed ? " is-dimmed" : ""}`}
                        data-branch={lbl.branch}
                        style={{ left: lbl.x, top: lbl.y }}
                      >
                        {lbl.label}
                      </span>
                    );
                  })}

                  {Object.entries(CONSTELLATION_NODES).map(([name, node]) => {
                    const skill = findSkill(name);
                    const isSelected = selectedName === name;
                    const isOnPath = activeLineage.nodes.has(name) && !isSelected;
                    const isHovered = hoveredName === name || hoverLineage.nodes.has(name);
                    const isDimmed =
                      branchFilter !== "ALL" &&
                      node.branch !== "core" &&
                      node.branch !== branchFilter;

                    return (
                      <button
                        type="button"
                        key={name}
                        className={[
                          "skill-node",
                          node.keystone ? "skill-node--keystone" : "",
                          isSelected ? "is-selected" : "",
                          isOnPath ? "is-on-path" : "",
                          isHovered ? "is-hovered" : "",
                          isDimmed ? "is-dimmed" : "",
                        ].filter(Boolean).join(" ")}
                        style={{
                          left: node.x,
                          top: node.y,
                          "--node-tier": node.tier,
                        }}
                        data-node={name}
                        data-branch={node.branch}
                        aria-pressed={isSelected}
                        aria-label={`${skill.displayName || name}: ${skill.category}, level ${skill.level}%`}
                        onClick={() => selectSkill(name)}
                        onMouseEnter={() => {
                          setHoveredName(name);
                          playSound("hover");
                        }}
                        onMouseLeave={() => setHoveredName(null)}
                      >
                        {isSelected && (
                          <>
                            <span className="skill-node__orbit" aria-hidden="true"></span>
                            <span
                              key={`wave-${pathAnimationKey}`}
                              className="skill-node__shockwave"
                              aria-hidden="true"
                            ></span>
                          </>
                        )}
                        <span className="skill-node__icon" aria-hidden="true">
                          <SkillLogo name={name} size={node.keystone ? 30 : 24} />
                        </span>
                        <span className="skill-node__name">{name}</span>
                        <span className="skill-node__level">
                          LV {Math.max(1, Math.round((Number(skill.level) || 0) / 20))}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* NATIVE MOBILE VERTICAL RPG LADDER (<= 768px) */}
            <section
              className={`tree-mobile-constellation${mobileTreeMode === "ladder" ? " is-visible" : ""}`}
              aria-label="Mobile RPG skill branches"
            >
              <button
                type="button"
                className={`tree-mobile-keystone${selectedName === "DEVELOPER" ? " is-selected" : ""}`}
                onClick={() => selectSkill("DEVELOPER")}
              >
                <SkillLogo name="DEVELOPER" size={32} />
                <div>
                  <span>KEYSTONE · LV 5</span>
                  <strong>DEVELOPER CORE</strong>
                </div>
              </button>

              {ladderBranches.map((branch) => (
                <div className="tree-mobile-branch" key={branch.key} data-accent={branch.accent}>
                  <h3 className="tree-mobile-branch__title">{branch.label}</h3>
                  <div className="tree-mobile-ladder">
                    {branch.nodes.map((nodeName, idx) => {
                      const sk = findSkill(nodeName);
                      const isSel = selectedName === nodeName;
                      const isPath = activeLineage.nodes.has(nodeName);
                      return (
                        <div className="tree-mobile-step" key={nodeName}>
                          {idx > 0 && (
                            <span
                              className={`tree-mobile-link${isPath ? " is-lit" : ""}`}
                              aria-hidden="true"
                            ></span>
                          )}
                          <button
                            type="button"
                            className={`tree-mobile-node${isSel ? " is-selected" : ""}${isPath ? " is-on-path" : ""}`}
                            aria-pressed={isSel}
                            onClick={() => selectSkill(nodeName)}
                          >
                            <span className="tree-mobile-node__logo">
                              <SkillLogo name={nodeName} size={28} />
                            </span>
                            <div className="tree-mobile-node__info">
                              <strong>{nodeName}</strong>
                              <small>{sk.category}</small>
                            </div>
                            <span className="tree-mobile-node__rank">
                              LV {Math.max(1, Math.round((Number(sk.level) || 0) / 20))}
                            </span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </section>

            {/* LIVE NODE INSPECTOR DRAWER */}
            <aside className="tree-inspector rpg-panel" aria-live="polite" key={`insp-${selectedName}`}>
              <div className="tree-inspector__head">
                <div className="tree-inspector__logo">
                  <SkillLogo name={selectedSkill.name} size={42} />
                </div>
                <div>
                  <p className="rpg-eyebrow">{selectedSkill.category}</p>
                  <h3>{selectedSkill.displayName || selectedSkill.name}</h3>
                </div>
                <span className="tree-inspector__rank">LV {skillRank} / 5</span>
              </div>

              <div className="tree-inspector__gauge">
                <div className="tree-inspector__gauge-top">
                  <span>MASTERY ATTUNEMENT</span>
                  <strong>{selectedSkill.level}%</strong>
                </div>
                <div className="tree-inspector__gauge-track">
                  <span style={{ "--target-w": `${Number(selectedSkill.level) || 0}%` }}></span>
                </div>
              </div>

              <p className="tree-inspector__desc">{selectedSkill.description}</p>

              <div className="tree-inspector__lineage">
                <div>
                  <span>PREREQUISITE</span>
                  <strong>{activeLineage.parent || "ROOT KEYSTONE"}</strong>
                </div>
                <div>
                  <span>NEXT UNLOCKS</span>
                  <strong>{childNodes.length > 0 ? childNodes.join(" · ") : "CAPSTONE REACHED"}</strong>
                </div>
              </div>

              <div className="tree-inspector__quests">
                <span>QUESTS FORGED WITH THIS SKILL</span>
                {selectedProjects.length > 0 ? (
                  <div className="rpg-rune-tags">
                    {selectedProjects.map((project) => (
                      <button
                        type="button"
                        className="rpg-rune-tag rpg-rune-tag--link"
                        key={project}
                        onClick={() => {
                          playSound("select");
                          openProject(project);
                        }}
                      >
                        {project} ↗
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="tree-inspector__empty">Applied across core builds &amp; workflows.</p>
                )}
              </div>
            </aside>
          </div>
        </div>
      ) : subTab === "LOADOUT" ? (
        /* VIEW 2: EQUIPPED LOADOUT / ITEM CHEST */
        <section className="rpg-loadout-stage" aria-labelledby="inventory-loadout-title">
          <div className="rpg-exp-header">
            <div>
              <p className="rpg-eyebrow">EQUIPPED LOADOUT · ITEM CHEST</p>
              <h2 className="rpg-section-title" id="inventory-loadout-title">INVENTORY ARSENAL</h2>
            </div>
            <div className="inventory-loadout__meta">
              <span className="inventory-loadout__equipped">ACTIVE: {selectedName}</span>
              <span>{visibleInventory.length} ITEMS</span>
            </div>
          </div>

          <div className="inventory-loadout__filters" role="group" aria-label="Inventory categories">
            {INVENTORY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`inventory-loadout__filter${inventoryCategory === category ? " is-active" : ""}`}
                aria-pressed={inventoryCategory === category}
                onClick={() => {
                  playSound("click");
                  setInventoryCategory(category);
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="inventory-grid">
            {visibleInventory.map((item) => {
              const isEquipped =
                normalize(item.label) === normalize(selectedName) ||
                (item.label === "JS" && selectedName === "JAVASCRIPT") ||
                (item.label === "KOTLIN" && selectedName === "JAVA / KOTLIN");
              return (
                <button
                  type="button"
                  className={`inventory-item${isEquipped ? " is-equipped" : ""}`}
                  data-rarity={item.rarity.toLowerCase()}
                  onClick={() => {
                    selectSkill(item.label === "JS" ? "JAVASCRIPT" : item.label);
                    setSubTab("ABILITIES");
                  }}
                  key={item.label}
                  title={item.desc}
                >
                  <span className="inventory-item__rarity" aria-hidden="true">◆</span>
                  <span className="inventory-item__icon" aria-hidden="true">
                    <SkillLogo name={item.label} size={40} />
                  </span>
                  <span className="inventory-item__label">{item.label}</span>
                  <small>{item.exp}</small>
                </button>
              );
            })}
          </div>
        </section>
      ) : (
        /* VIEW 3: AAA 3-COLUMN ABILITIES SHOWCASE */
        <div className="rpg-three-col rpg-three-col--skills">
          <aside className="rpg-col-left rpg-ability-lore" aria-live="polite">
            <div className="rpg-ability-lore__anim" key={selectedName}>
              <div className="rpg-ability-sigil" aria-hidden="true">
                <SkillLogo name={selectedSkill.name} size={52} />
              </div>

              <h2 className="rpg-hero-title">{selectedSkill.displayName || selectedSkill.name}</h2>
              <p className="rpg-meta-line">
                LVL {skillRank} &nbsp;&middot;&nbsp; MASTERY {selectedSkill.level}% &nbsp;&middot;&nbsp; <span>❖ {selectedProgression.state}</span> &nbsp;&middot;&nbsp; {selectedSkill.category.toUpperCase()}
              </p>

              <p className="rpg-lore-summary">{selectedSkill.description}</p>

              <div className="rpg-synergy-box">
                <strong>{selectedProjects.length > 0 ? "Quest Synergy (Click to inspect):" : "Progression Path:"}</strong>
                {selectedProjects.length > 0 ? (
                  <div className="rpg-rune-tags rpg-synergy-tags">
                    {selectedProjects.map((project) => (
                      <button
                        type="button"
                        className="rpg-rune-tag rpg-rune-tag--link"
                        key={project}
                        onClick={() => {
                          playSound("select");
                          openProject(project);
                        }}
                      >
                        {project} ↗
                      </button>
                    ))}
                  </div>
                ) : (
                  <p>{`Next mastery path: ${selectedProgression.next}.`}</p>
                )}
              </div>

              <div className="rpg-rune-tags" aria-label="Related technologies">
                {(RELATED_TECHNOLOGY[selectedSkill.name] || [selectedSkill.category]).map((tech) => (
                  <span className="rpg-rune-tag" key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="rpg-btn-wrap">
              <button
                type="button"
                className="rpg-gold-btn"
                onClick={() => {
                  playSound("select");
                  setTreeOpen(true);
                }}
              >
                ABILITY TREE
              </button>
              <span className="rpg-btn-hint" aria-hidden="true">INTERACTIVE MAP</span>
            </div>
          </aside>

          {/* CENTER STAGE: Interactive Dark-Fantasy Knight (Hover reveals real face) */}
          <div className="rpg-col-center rpg-hero-stage">
            <button
              type="button"
              className={`rpg-knight-reveal${unmasked ? " is-unmasked" : ""}`}
              aria-pressed={unmasked}
              aria-label="Hover or click knight to reveal John Benedict's face"
              onClick={() => {
                playSound("select");
                setUnmasked((prev) => !prev);
              }}
            >
              <div className="rpg-knight-aura" aria-hidden="true"></div>
              <KnightStage unmasked={unmasked} showFootSparkles className="knight-stage--skills" />
              <span className="rpg-knight-caption">
                <span className="rpg-knight-caption__masked">HOVER KNIGHT TO UNMASK</span>
                <span className="rpg-knight-caption__face">WARDEN · JOHN BENEDICT</span>
              </span>
            </button>
          </div>

          {/* RIGHT COLUMN: Gothic Socket Panel */}
          <aside className="rpg-col-right rpg-gothic-panel" aria-label="Skill sockets">
            <div className="rpg-socket-group">
              <h3 className="rpg-socket-heading">POWERS</h3>
              <div className="rpg-socket-cluster">
                {POWERS_ROWS.map((row, rIdx) => (
                  <TeardropSocketRow
                    key={`powers-${rIdx}`}
                    names={row}
                    selectedName={selectedName}
                    onSelect={selectSkill}
                    onHover={() => playSound("hover")}
                  />
                ))}
              </div>
            </div>

            <div className="rpg-socket-group">
              <h3 className="rpg-socket-heading">BLESSINGS</h3>
              <div className="rpg-socket-cluster">
                {BLESSINGS_ROWS.map((row, rIdx) => (
                  <TeardropSocketRow
                    key={`blessings-${rIdx}`}
                    names={row}
                    selectedName={selectedName}
                    onSelect={selectSkill}
                    onHover={() => playSound("hover")}
                  />
                ))}
              </div>
            </div>

            <div className="rpg-socket-group">
              <h3 className="rpg-socket-heading">ARCANE ORACLES</h3>
              <div className="rpg-socket-cluster">
                {ORACLES_ROWS.map((row, rIdx) => (
                  <TeardropSocketRow
                    key={`oracles-${rIdx}`}
                    names={row}
                    selectedName={selectedName}
                    onSelect={selectSkill}
                    onHover={() => playSound("hover")}
                  />
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
