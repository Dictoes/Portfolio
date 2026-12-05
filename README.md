# John Benedict B. Nacua | Developer Portfolio

An interactive dark-fantasy RPG portfolio built with React and Vite. Explore my experience, projects, skills, achievements, and contact information through a keyboard-friendly game-inspired interface.

## Live site

After GitHub Pages deployment completes, visit [dictoes.github.io/Portfolio](https://dictoes.github.io/Portfolio/).

## Features

- Character profile, experience journal, project gallery, skill tree, achievements, and contact sections.
- Interactive portfolio assistant powered by a Supabase Edge Function.
- Keyboard navigation, sound controls, and reduced-motion support.
- Responsive layout with project and certificate previews.

## Tech stack

- React 18
- Vite 5
- JavaScript (ES modules)
- CSS
- Supabase Edge Functions for the optional portfolio assistant

## Run locally

For an existing local copy of the project, use Node.js 20 or later:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

To create and preview a production build:

```bash
npm run build
npm run preview
```

### Optional assistant configuration

The portfolio works without assistant configuration. To enable Xyph AI locally, copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.

PowerShell:

```powershell
Copy-Item .env.example .env.local
```

macOS/Linux:

```bash
cp .env.example .env.local
```

For GitHub Pages, add those variable names under **Settings → Secrets and variables → Actions → Variables**. Vite variables are included in browser code: use only the Supabase publishable key, never a service-role key or Gemini API key. Keep provider secrets in Supabase Edge Function Secrets.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys the site when changes are pushed to `main`, or when manually started from the GitHub Actions tab. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The production build uses the `/Portfolio/` base path. If you rename the GitHub repository, update the base path in `vite.config.js` to match.

## Updating portfolio content

- Projects: `src/data/projects.json`
- Skills: `src/data/skills.json`
- Quests: `src/data/quests.json`
- Inventory loadout: `src/data/inventory.js`
- Experience entries: `src/components/screens/ExperienceScreen.jsx`
- Profile and contact copy: `src/components/screens/ProfileScreen.jsx` and `src/components/screens/ContactScreen.jsx`
- Images and other static media: `public/assets/`

For project images, place files in `public/assets/projects/` and use paths such as `assets/projects/example.png` in the project data. Keep asset paths relative so they also work under GitHub Pages' `/Portfolio/` path.

## Controls

| Key | Action |
| --- | --- |
| Arrow keys | Move through the title menu |
| Enter / Space | Select the title menu option |
| `1`–`6` | While inside the portfolio, open Character, Experience, Projects, Skills, Achievements, or Contact |
| `Q` / `E` | Move to the previous or next section |
| `Z` / `C` | Change filters while on the Experience screen |
| `Esc` | Return to the title screen |
| `M` | Toggle sound effects |
| `S` | Open settings |

Soundtrack and settings controls are also available in the interface.
