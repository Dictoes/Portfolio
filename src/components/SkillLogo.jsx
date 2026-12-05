/**
 * Full-color developer technology logo tiles styled after crisp rounded
 * squircle app badges (HTML5, CSS3, JS, Java, Kotlin, PHP, SQL, C, Git,
 * VS Code, Figma, LibGDX, Canva, Filmora, Hardware, Networking).
 */
function normalizeKey(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export default function SkillLogo({ name, size = 32, className = "" }) {
  const key = normalizeKey(name);

  if (key === "html") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#E34F26" />
        <path d="M12 10h16l-1.5 16.5L20 29l-6.5-2.5L12 10z" fill="#fff" opacity="0.16" />
        <path
          d="M13 11h14l-.4 3.4H16.9l.3 3.2h9l-.9 8.9L20 28.4l-5.3-1.9-.3-3.8h3.3l.2 1.6 2.1.7 2.1-.7.3-3.3H14l-.9-10z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === "css") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#1572B6" />
        <path
          d="M13 11h14l-.4 3.4h-8.5l.3 3.1h7.9l-.9 9L20 28.4l-5.3-1.9-.3-3.8h3.3l.2 1.6 2.1.7 2.1-.7.3-3.3h-7.1l-.3-3.4h7.7l.3-3.2H13.4L13 11z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === "javascript" || key === "js") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#F7DF1E" />
        <text
          x="33"
          y="33"
          textAnchor="end"
          fill="#1F2024"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="-0.5"
        >
          JS
        </text>
      </svg>
    );
  }

  if (key.includes("javakotlin") || key === "java") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        {/* Steam waves */}
        <path d="M21 8c2 2.2-2.2 4.2 0 6.8" stroke="#F89820" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M25 9.5c1.5 1.8-1.5 3.3 0 5.3" stroke="#F89820" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        {/* Coffee cup + saucer */}
        <path d="M13 19h11v4.5a5.5 5.5 0 0 1-11 0V19z" fill="#E8ECF5" />
        <path d="M24 20h2.5a2 2 0 0 1 0 4H24" stroke="#E8ECF5" strokeWidth="2" fill="none" />
        <ellipse cx="18.5" cy="30.5" rx="8.5" ry="2" fill="#5382A1" />
      </svg>
    );
  }

  if (key === "kotlin") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="kotlinGrad" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7F52FF" />
            <stop offset="50%" stopColor="#C711E1" />
            <stop offset="100%" stopColor="#E44857" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="8" fill="#232734" />
        <polygon points="9,9 31,9 20,20 31,31 9,31" fill="url(#kotlinGrad)" />
      </svg>
    );
  }

  if (key.includes("phpmysql") || key === "php") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <ellipse cx="20" cy="20" rx="15" ry="9" fill="#4F5B93" opacity="0.35" />
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="13.5"
          letterSpacing="-0.4"
        >
          php
        </text>
      </svg>
    );
  }

  if (key === "sql") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <ellipse cx="20" cy="12" rx="10" ry="3.8" fill="none" stroke="#53B8E8" strokeWidth="2.1" />
        <path d="M10 12v8c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-8" fill="none" stroke="#53B8E8" strokeWidth="2.1" />
        <path d="M10 20v8c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-8" fill="none" stroke="#53B8E8" strokeWidth="2.1" />
      </svg>
    );
  }

  if (key === "c") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#3949AB" />
        <path
          d="M27.2 14.5a8.5 8.5 0 1 0 0 11"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === "git") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#F05032" />
        <g transform="translate(20 20) rotate(45)">
          <rect x="-10" y="-10" width="20" height="20" rx="3" fill="#FFFFFF" />
        </g>
        <path d="M17.5 13.5v13M17.5 16.5l5 5v3" stroke="#F05032" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="17.5" cy="15.5" r="2.1" fill="#F05032" />
        <circle cx="17.5" cy="25" r="2.1" fill="#F05032" />
        <circle cx="22.5" cy="22.5" r="2.1" fill="#F05032" />
      </svg>
    );
  }

  if (key === "vscode") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <path d="M26 8l6 3v18l-6 3-13-11.5L9.5 23 8 21.5 14 16 8 10.5 9.5 9 13 11.5 26 8z" fill="#007ACC" />
        <path d="M26 8l6 3v18l-6 3V8z" fill="#29B6F6" />
      </svg>
    );
  }

  if (key === "figma") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <path d="M15.5 8H20v8h-4.5a4 4 0 0 1 0-8z" fill="#F24E1E" />
        <path d="M20 8h4.5a4 4 0 0 1 0 8H20V8z" fill="#FF7262" />
        <path d="M15.5 16H20v8h-4.5a4 4 0 0 1 0-8z" fill="#A259FF" />
        <circle cx="24" cy="20" r="4" fill="#1ABCFE" />
        <path d="M15.5 24H20v4a4 4 0 1 1-4.5-4z" fill="#0ACF83" />
      </svg>
    );
  }

  if (key === "libgdx") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <rect x="6" y="10" width="28" height="20" rx="5" fill="#D93832" />
        <text
          x="20"
          y="24"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="800"
          fontSize="10.5"
          letterSpacing="0.4"
        >
          GDX
        </text>
      </svg>
    );
  }

  if (key === "canva") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="canvaGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C4CC" />
            <stop offset="100%" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="8" fill="url(#canvaGrad)" />
        <path d="M26 14.5a7.5 7.5 0 1 0 0 11" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === "filmora") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <polygon points="12,11 21,20 12,29 9,26 15,20 9,14" fill="#3BE8B0" />
        <polygon points="21,11 30,20 21,29 18,26 24,20 18,14" fill="#1AB7EA" />
      </svg>
    );
  }

  if (key.includes("hardware")) {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <rect x="12" y="12" width="16" height="16" rx="2" fill="#2B3245" stroke="#49C582" strokeWidth="2.2" />
        <rect x="16" y="16" width="8" height="8" fill="#49C582" />
        <path d="M16 7v5M24 7v5M16 28v5M24 28v5M7 16h5M7 24h5M28 16h5M28 24h5" stroke="#D8BE89" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes("network")) {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <circle cx="20" cy="11" r="3" fill="#4FC3F7" />
        <circle cx="11" cy="27" r="3" fill="#4FC3F7" />
        <circle cx="29" cy="27" r="3" fill="#4FC3F7" />
        <path d="M20 14v5m0 0l-7.5 6m7.5-6l7.5 6" stroke="#D8BE89" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === "react") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#20232A" />
        <circle cx="20" cy="20" r="2.4" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1.7" fill="none">
          <ellipse cx="20" cy="20" rx="12.5" ry="4.8" />
          <ellipse cx="20" cy="20" rx="12.5" ry="4.8" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="12.5" ry="4.8" transform="rotate(120 20 20)" />
        </g>
      </svg>
    );
  }

  if (key === "tailwind" || key === "tailwindcss") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#0F172A" />
        <path
          d="M14 16.5c1.3-3.6 3.7-5.4 7.2-5.4 5.2 0 5.9 3.9 8.5 4.5 1.7.4 3.2-.2 4.5-1.9-1.3 3.6-3.7 5.4-7.2 5.4-5.2 0-5.9-3.9-8.5-4.5-1.7-.4-3.2.2-4.5 1.9zm-8 9c1.3-3.6 3.7-5.4 7.2-5.4 5.2 0 5.9 3.9 8.5 4.5 1.7.4 3.2-.2 4.5-1.9-1.3 3.6-3.7 5.4-7.2 5.4-5.2 0-5.9-3.9-8.5-4.5-1.7-.4-3.2.2-4.5 1.9z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  if (key === "springboot" || key === "spring") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#1B261E" />
        <circle cx="20" cy="21" r="10.5" fill="none" stroke="#6DB33F" strokeWidth="2.8" strokeDasharray="52 14" strokeLinecap="round" transform="rotate(-120 20 21)" />
        <path d="M20 9v9" stroke="#6DB33F" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M16.5 23.5c2.2 2.4 5.6 2 7.5-.5 1.4-1.8 1.5-5 .5-7-2.6 2-5.8 4.4-8 7.5z" fill="#6DB33F" />
      </svg>
    );
  }

  if (key === "python") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#232734" />
        <path d="M19.8 8.5c-5.4 0-5 2.4-5 2.4v2.6h5.1v.8H12.7s-3.5-.4-3.5 5.1c0 5.5 3.1 5.3 3.1 5.3h1.8v-2.6s-.1-3.1 3.1-3.1h5.2s2.9 0 2.9-2.8V11.3s.4-2.8-5.5-2.8zm-2.7 1.6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" fill="#3776AB" />
        <path d="M20.2 31.5c5.4 0 5-2.4 5-2.4v-2.6h-5.1v-.8h7.2s3.5.4 3.5-5.1c0-5.5-3.1-5.3-3.1-5.3h-1.8v2.6s.1 3.1-3.1 3.1h-5.2s-2.9 0-2.9 2.8v4.9s-.4 2.8 5.5 2.8zm2.7-1.6a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" fill="#FFD43B" />
      </svg>
    );
  }

  if (key === "supabase") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#18231E" />
        <path d="M21.2 31.8c-.6.8-1.9.4-1.9-.6V21.5h9.2c1.4 0 2.2 1.6 1.3 2.7l-8.6 7.6z" fill="#3ECF8E" />
        <path d="M18.8 8.2c.6-.8 1.9-.4 1.9.6v9.7h-9.2c-1.4 0-2.2-1.6-1.3-2.7l8.6-7.6z" fill="#249361" />
      </svg>
    );
  }

  if (key === "vercel") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#0D0F14" stroke="#303644" strokeWidth="1.2" />
        <polygon points="20,10 31,29 9,29" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === "gemini") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="geminiGrad" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="52%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#26C6DA" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="8" fill="#181C2E" />
        <path
          d="M20 7.5C20 14.8 25.2 20 32.5 20C25.2 20 20 25.2 20 32.5C20 25.2 14.8 20 7.5 20C14.8 20 20 14.8 20 7.5Z"
          fill="url(#geminiGrad)"
        />
      </svg>
    );
  }

  if (key === "chatgpt") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#10A37F" />
        <g stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <circle cx="20" cy="20" r="4.2" />
          <path d="M20 9.5a5 5 0 0 1 4.4 7.3M29 14.8a5 5 0 0 1-4.3 7.5M29 25.2a5 5 0 0 1-8.7.2M20 30.5a5 5 0 0 1-4.4-7.3M11 25.2a5 5 0 0 1 4.3-7.5M11 14.8a5 5 0 0 1 8.7-.2" />
        </g>
      </svg>
    );
  }

  if (key === "claude") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#D97757" />
        <g stroke="#FFF5EC" strokeWidth="2.4" strokeLinecap="round">
          <line x1="20" y1="9" x2="20" y2="31" />
          <line x1="9" y1="20" x2="31" y2="20" />
          <line x1="12.2" y1="12.2" x2="27.8" y2="27.8" />
          <line x1="27.8" y1="12.2" x2="12.2" y2="27.8" />
        </g>
        <circle cx="20" cy="20" r="2.8" fill="#D97757" />
      </svg>
    );
  }

  if (key === "grok") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#12141A" stroke="#303644" strokeWidth="1.2" />
        <circle cx="20" cy="20" r="8.5" fill="none" stroke="#FFFFFF" strokeWidth="2.6" />
        <path d="M10.5 29.5L29.5 10.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === "deepseek") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#1C2A4E" />
        <path
          d="M11 21.5c0-5 4.2-8.5 9.6-8.5 4.2 0 7.6 2.3 9.2 5.6.9-.6 2-.8 2.8-.2-.4 1.6-1.4 2.7-2.6 3.3-.6 4.1-4.3 7.3-9.3 7.3-5.4 0-9.7-3.3-9.7-7.5z"
          fill="#4D6BFE"
        />
        <circle cx="17.2" cy="19.5" r="1.5" fill="#FFFFFF" />
        <path d="M13 24.2c2.5 1.4 6.2 1.2 8.5-.4" stroke="#DCE6FF" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  if (key === "copilot") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="copilotGrad" x1="8" y1="12" x2="32" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#58A6FF" />
            <stop offset="100%" stopColor="#A371F7" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="8" fill="#1E2433" />
        <path
          d="M12.5 14.5C14 11.5 17 10.5 20 10.5s6 1 7.5 4c2.4.8 4 2.8 4 5.5 0 3.8-2.8 7.5-11.5 7.5S8.5 23.8 8.5 20c0-2.7 1.6-4.7 4-5.5z"
          fill="url(#copilotGrad)"
        />
        <rect x="13" y="16.5" width="5.5" height="6" rx="2.5" fill="#121622" />
        <rect x="21.5" y="16.5" width="5.5" height="6" rx="2.5" fill="#121622" />
        <circle cx="15.7" cy="19.5" r="1.1" fill="#79C0FF" />
        <circle cx="24.2" cy="19.5" r="1.1" fill="#D2A8FF" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#1D202B" stroke="#D8BE89" strokeWidth="1.5" />
      <path d="M10 27h20v3H10v-3zm1-3l-2-11 7 5 4-7 4 7 7-5-2 11H11z" fill="#F4E2B8" />
    </svg>
  );
}
