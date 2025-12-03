# Copilot instructions for Homesmart Landing Page

This repository is a small static landing page built with Vite and Tailwind CSS. The guidance below highlights project structure, workflows, conventions, and concrete examples an AI coding agent should follow to be productive.

1. Project overview
- **Purpose:** Single-page static landing site (no backend). Primary entry is `index.html` which loads `src/main.js`.
- **Build tool:** Vite (`dev`, `build`, `preview` scripts in `package.json`).
- **Styling:** Tailwind CSS configured via `tailwind.config.js` and `postcss.config.js`. The main stylesheet is `src/style.css` and it contains the Tailwind directives (`@tailwind base; @tailwind components; @tailwind utilities;`).

2. Important files
- `index.html` — HTML entry; includes `<script type="module" src="/src/main.js"></script>`.
- `src/main.js` — JavaScript entry module; imports `src/style.css` and initializes UI (calls `setupCounter`).
- `src/counter.js` — small example component that manipulates DOM; pattern to follow for tiny modules.
- `src/style.css` — Tailwind directives + project-specific base styles.
- `tailwind.config.js` — `content` globs determine which files Tailwind scans for classes. If new file extensions or folders are added, update this file.
- `package.json` — contains `dev`, `build`, `preview` scripts (run via `npm run <script>`).

3. Development workflow (commands)
- Start dev server (hot reload): `npm run dev` (Vite). Use PowerShell on Windows.
- Build production assets: `npm run build`.
- Preview build locally: `npm run preview`.

4. Conventions and patterns an AI should follow
- Keep code ESM-compatible — `package.json` uses `"type": "module"`.
- Assets: Vite supports both absolute imports (e.g. `/vite.svg`) and relative imports (e.g. `./javascript.svg`). Follow existing patterns in `src/main.js`.
- Component pattern: small modules export functions (see `setupCounter(element)` in `src/counter.js`). Prefer simple named exports for DOM widgets.
- Styling: prefer Tailwind utility classes in markup for layout and small components; use `src/style.css` for global/custom CSS and design tokens. When adding new markup files, ensure the file extension is covered by `tailwind.config.js` content globs.

5. When modifying Tailwind or adding files
- If you add new file types (e.g., `.jsx`, `.svelte`, `.html` in new folders), update `tailwind.config.js` `content` array so Tailwind picks up classes.
- Avoid removing the top-level Tailwind directives from `src/style.css`.

6. Testing & linting
- There are no test or lint scripts provided. Do not add assumptions about test runners; if you add tests, also add corresponding `devDependencies` and `scripts` updates in `package.json`.

7. Common edits examples (copyable guidance)
- Add a new UI module and hook it up:
  - Create `src/components/hero.js` exporting `setupHero(root)`.
  - In `src/main.js`: `import { setupHero } from './components/hero.js'` and call `setupHero(document.querySelector('#hero'))`.
- Add styles for a new component:
  - Put global rules in `src/style.css` and use Tailwind classes in HTML.
  - If you need theme extensions, add them to `tailwind.config.js` under `theme.extend`.

8. Safety & boundaries for AI edits
- This is a static UI project — do not introduce server-side code or environment-variable dependent builds unless the user requests it.
- Keep changes minimal and focused. Preserve `package.json` scripts unless asked to change build behavior.

9. Helpful notes discovered in the repo
- The repo uses Tailwind plugin `@tailwindcss/forms` (see `tailwind.config.js`).
- `src/main.js` demonstrates importing both local and absolute assets; follow the same pattern for new images/icons.

If any of these points are unclear or you want me to expand specific sections (e.g., adding a CONTRIBUTING snippet, automated formatting, or CI integration), tell me which area to expand.
