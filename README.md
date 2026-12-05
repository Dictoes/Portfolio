# John Benedict B. Nacua | Developer Portfolio

An interactive dark-fantasy RPG portfolio built with React and Vite. Explore my experience, projects, skills, achievements, and contact information through a keyboard-friendly game-inspired interface.

## Live site

Visit the live portfolio at [johnbenedictnacua.vercel.app](https://johnbenedictnacua.vercel.app/).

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

For a Vercel deployment, add the same variables under **Project Settings → Environment Variables** and redeploy. Vite variables are included in browser code: use only the Supabase publishable key, never a service-role key or Gemini API key. Keep provider secrets in Supabase Edge Function Secrets.

## Deploy with Vercel

This repository is connected to Vercel. Vercel builds and deploys pushes to the production branch configured in the project’s **Settings → Git** page. The project uses Vite’s default root base path.

## Updating portfolio content

- Projects: `src/data/projects.json`
- Skills: `src/data/skills.json`
- Quests: `src/data/quests.json`
- Inventory loadout: `src/data/inventory.js`
- Experience entries: `src/components/screens/ExperienceScreen.jsx`
- Profile and contact copy: `src/components/screens/ProfileScreen.jsx` and `src/components/screens/ContactScreen.jsx`
- Images and other static media: `public/assets/`

For project images, place files in `public/assets/projects/` and use paths such as `assets/projects/example.png` in the project data.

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
