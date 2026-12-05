import certificates from "../data/certificates.json";
import projects from "../data/projects.json";
import skills from "../data/skills.json";

const profile = [
  "John Benedict B. Nacua is an aspiring software developer and a student at Cebu Institute of Technology - University.",
  "His portfolio highlights practical web, Android, and 2D game development, hands-on hardware experience, and AI-assisted workflows.",
  "He is currently open to software internships and collaborations and is developing full-stack React, Spring Boot, and AI workflow skills.",
];

const skillFacts = skills.map(
  ({ name, category, description }) => `${name} (${category}): ${description}`,
);

const projectFacts = projects.map((project) => {
  const details = [
    project.role,
    project.description,
    project.technologies?.length ? `Technologies: ${project.technologies.join(", ")}.` : "",
    project.highlights?.length ? `Highlights: ${project.highlights.join(" ")}` : "",
  ].filter(Boolean);

  return `${project.name}: ${details.join(" ")}`;
});

const certificateFacts = certificates.map((certificate) => {
  const details = [
    certificate.issuer ? `Issuer: ${certificate.issuer}.` : "",
    certificate.issuedDate ? `Date: ${certificate.issuedDate}.` : "",
    certificate.summary,
    certificate.skills?.length ? `Skills: ${certificate.skills.join(", ")}.` : "",
  ].filter(Boolean);

  return `${certificate.title}: ${details.join(" ")}`;
});

export const PORTFOLIO_ASSISTANT_CONTEXT = [
  "PROFILE",
  ...profile,
  "",
  "SKILLS",
  ...skillFacts,
  "",
  "PROJECTS",
  ...projectFacts,
  "",
  "CERTIFICATES",
  ...certificateFacts,
].join("\n");
