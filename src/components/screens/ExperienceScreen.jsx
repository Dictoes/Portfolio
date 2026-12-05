import { useEffect, useMemo, useState } from "react";
import { useApp } from "../../context/AppContext.jsx";

const EXPERIENCE_ITEMS = [
  {
    title: "TECHNICAL OPERATIONS OFFICER - (2026-2027)",
    description: "Serve on the Committee of Technical Operations for the Computer Students' Society (CSS), a school organization under the Information Technology department. I support the organization's technical operations, coordinate technology-related activities, and help deliver projects that improve students' IT experience.",
    status: "COMPLETED",
  },
  {
    title: "GOOGLE DEVELOPER GROUPS ON CAMPUS CIT-U (2026-2027)",
    description: "Member of Google Developer Groups on Campus CIT-U, a student community that connects learners and developers through technology, knowledge sharing, and collaborative activities.",
  },
  {
    title: "PHILIPPINE STARTUP CHALLENGE IDEATHON 2026 — TULAY",
    description: "Participated in the Philippine Startup Challenge Ideathon 2026 alongside my team, designing and presenting TULAY—an interactive Figma prototype built for the competition. Although we didn't make it to the Top 25, the challenge gave me valuable hands-on experience in startup ideation, rapid UI/UX prototyping, and pitching.",
    tools: ["Figma", "UI/UX Design", "Prototyping"],
    link: "https://www.figma.com/proto/1V3apU1cJp1gGBY1fKALAv/TULAY---Prototype?node-id=9-22616&starting-point-node-id=9%3A22616",
    linkLabel: "OPEN TULAY PROTOTYPE ↗",
  },
  {
    title: "OUTSTANDING STUDENT - (2022-2024)",
    description: "Recognized on the Honor Roll for outstanding academic performance during the First Semester of School Year 2023-2024 at St. Cecilia's College - Cebu, Inc.",
    section: "honors",
  },
  {
    title: "RESEARCH LEADER - (2022-2024)",
    description: "Led a research group during my academic years by organizing tasks, reviewing our work, keeping the project on schedule, and preparing the team for presentation. I presented and defended our research before a panel specific to our school, working with standards and expectations different from those used by other schools.",
  },
  {
    title: "IT WORK IMMERSION & PC BUILDING",
    description: "Completed 240 hours of TVL work immersion (Feb 5 – Mar 15, 2024) at Ragomez Computer Trading & Build PC, assembling and troubleshooting desktop hardware, working with Ethernet networking, and assisting customers with practical computer needs.",
  },
  {
    title: "JAVA CERTIFICATION",
    description: "Passed my Java Certification with a 91% score. Strengthened my programming knowledge and gained greater confidence working with Java.",
  },
  {
    title: "PC ASSEMBLY & HARDWARE",
    description: "Built a complete PC from scratch. Gained practical experience in assembling computer hardware and understanding how its components work together.",
  },
  {
    title: "NETWORK CABLING",
    description: "Learned and performed Ethernet cable crimping and termination, gaining hands-on experience with physical network connections and basic networking.",
  },
  {
    title: "TEAM GAME DEVELOPMENT",
    description: "Co-developed Stratagem, a 2D strategy game. Worked with the development team and contributed to the game's code while gaining experience in collaborative software development.",
  },
  {
    title: "SOLO SOFTWARE DEVELOPMENT",
    description: "Independently built Jnotaly, transforming engineering review notes into an interactive reviewer and quiz platform for studying and self-testing.",
  },
  {
    title: "FIRST JAVA GUI DEVELOPMENT",
    description: "Built a GUI-based vending machine in Java during Grade 11. Applied programming concepts to create a functional interactive application.",
  },
  {
    title: "UI/UX DESIGN & FIGMA",
    description: "Gained hands-on experience designing interfaces and visual layouts using Figma. Practiced creating clean, organized, and user-friendly designs while developing an eye for UI/UX.",
    tools: ["Figma"],
  },
  {
    title: "GRAPHIC DESIGN & CANVA",
    description: "Gained experience creating and editing visual content using Canva. Worked with layouts, typography, graphics, and visual elements to create clean and engaging designs.",
    tools: ["Canva"],
  },
  {
    title: "VIDEO EDITING & FILMORA",
    description: "Gained hands-on experience editing videos using Filmora. Worked with video clips, transitions, text, effects, audio, and overall presentation to create polished video content.",
    tools: ["Filmora"],
  },
];

const FILTERS = ["ALL", "ONGOING", "COMPLETED", "HONORS"];

function ExperienceEntry({ item, number }) {
  const isOngoing = item.status === "ONGOING QUEST";
  const isHonor = item.section === "honors";

  return (
    <li
      className={`rpg-chronicle-card${number == null ? " rpg-chronicle-card--no-num" : ""}${isOngoing ? " is-ongoing" : ""}${isHonor ? " is-honor" : ""}`}
      key={item.title}
    >
      <div className="rpg-chronicle-card__head">
        {number != null && <span className="rpg-chronicle-card__num">{String(number).padStart(2, "0")}</span>}
        <span className={`rpg-chronicle-card__status${isOngoing ? " is-ongoing" : ""}${isHonor ? " is-honor" : ""}`}>
          {isOngoing ? "◆ ONGOING QUEST" : isHonor ? "★ HONOR BADGE" : "✓ QUEST COMPLETE"}
        </span>
      </div>
      <h3 className="rpg-chronicle-card__title">{item.title}</h3>
      <p className="rpg-chronicle-card__desc">{item.description}</p>
      {item.tools && (
        <div className="rpg-rune-tags" aria-label="Tools used">
          {item.tools.map((tool) => <span className="rpg-rune-tag" key={tool}>{tool}</span>)}
        </div>
      )}
      {item.link && (
        <a
          className="rpg-chronicle-card__link"
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.linkLabel || "OPEN LINK ↗"}
        </a>
      )}
    </li>
  );
}

export default function ExperienceScreen() {
  const { currentScreen, settingsOpen, playSound } = useApp();
  const [filter, setFilter] = useState("ALL");

  const stats = useMemo(() => {
    const ongoing = EXPERIENCE_ITEMS.filter((item) => item.status === "ONGOING QUEST").length;
    const honors = EXPERIENCE_ITEMS.filter((item) => item.section === "honors").length;
    const completed = EXPERIENCE_ITEMS.length - ongoing - honors;
    return { total: EXPERIENCE_ITEMS.length, ongoing, completed, honors };
  }, []);
  const filters = FILTERS.filter((key) => key !== "ONGOING" || stats.ongoing > 0);
  const activeFilter = filters.includes(filter) ? filter : "ALL";

  const experienceItems = useMemo(() => {
    const nonHonors = EXPERIENCE_ITEMS.filter((item) => item.section !== "honors");
    if (activeFilter === "ONGOING") return nonHonors.filter((item) => item.status === "ONGOING QUEST");
    if (activeFilter === "COMPLETED") return nonHonors.filter((item) => item.status !== "ONGOING QUEST");
    if (activeFilter === "HONORS") return [];
    return nonHonors;
  }, [activeFilter]);

  const honorItems = useMemo(() => {
    if (activeFilter === "ONGOING" || activeFilter === "COMPLETED") return [];
    return EXPERIENCE_ITEMS.filter((item) => item.section === "honors");
  }, [activeFilter]);

  function cycleFilter(dir) {
    const idx = filters.indexOf(activeFilter);
    const next = filters[(idx + dir + filters.length) % filters.length];
    playSound("click");
    setFilter(next);
  }

  useEffect(() => {
    function handleKeydown(event) {
      if (currentScreen !== "quests" || settingsOpen) return;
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
      }
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  });

  return (
    <div className="rpg-page-wrap">
      <div className="rpg-subnav" role="group" aria-label="Filter experience quests">
        <button type="button" className="rpg-keycap-btn rpg-keycap-btn--sm" onClick={() => cycleFilter(-1)} aria-label="Previous filter">Z</button>
        {filters.map((key, idx) => (
          <div className="rpg-subnav__entry" key={key}>
            {idx > 0 && <span className="rpg-topnav__sep" aria-hidden="true">◆</span>}
            <button
              type="button"
              className={`rpg-subtab${activeFilter === key ? " is-active" : ""}`}
              aria-pressed={activeFilter === key}
              onClick={() => {
                playSound("click");
                setFilter(key);
              }}
            >
              {key}
            </button>
          </div>
        ))}
        <button type="button" className="rpg-keycap-btn rpg-keycap-btn--sm" onClick={() => cycleFilter(1)} aria-label="Next filter">C</button>
      </div>

      <div className="rpg-exp-header">
        <div>
          <p className="rpg-eyebrow">ADVENTURER&apos;S CHRONICLE</p>
          <h2 className="rpg-section-title">EXPERIENCE JOURNAL</h2>
        </div>
        <div className="rpg-exp-metrics" aria-label="Quest statistics">
          <div><span>TOTAL</span><strong>{stats.total}</strong></div>
          {stats.ongoing > 0 && <div><span>ONGOING</span><strong className="is-crimson">{stats.ongoing}</strong></div>}
          <div><span>COMPLETED</span><strong>{stats.completed}</strong></div>
          <div><span>HONORS</span><strong className="is-gold">{stats.honors}</strong></div>
        </div>
      </div>

      {experienceItems.length > 0 && (
        <ol className="rpg-chronicle-grid" aria-label="Experience quests">
          {experienceItems.map((item, index) => (
            <ExperienceEntry item={item} number={index + 1} key={item.title} />
          ))}
        </ol>
      )}

      {honorItems.length > 0 && (
        <section className="experience-section" aria-labelledby="honors-heading">
          <h3 className="rpg-socket-heading rpg-socket-heading--left" id="honors-heading">HONORS &amp; AWARDS</h3>
          <ol className="rpg-chronicle-grid" aria-label="Honors and awards">
            {honorItems.map((item) => (
              <ExperienceEntry item={item} number={null} key={item.title} />
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
