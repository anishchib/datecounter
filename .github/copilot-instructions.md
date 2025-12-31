<!-- .github/copilot-instructions.md: Project-specific guidance for AI coding agents -->

# Copilot instructions for the datecounter project

Purpose: Give an AI coding agent immediate, actionable knowledge to be productive in this Vite + React + Tailwind project.

1. Big picture

- This is a minimal Vite React app (entry: [index.html](index.html) -> [src/main.jsx](src/main.jsx#L1-L20) -> [src/App.jsx](src/App.jsx#L1-L200)).
- UI styling uses Tailwind plus a small `src/App.css` for extra layout/animation rules.
- Date logic uses `moment` (state holds a `moment` object and mutations use `clone()` before `add`/`subtract`) — see the reducer in [src/App.jsx](src/App.jsx#L1-L80).

2. Build / dev / lint commands

- Start dev server (HMR): `npm run dev` (runs `vite`) — see [package.json](package.json#L1-L40).
- Production build: `npm run build`.
- Preview production build: `npm run preview`.
- Linting: `npm run lint` (ESLint config in `eslint.config.js`).

3. Project-specific conventions and patterns

- Component state: `useReducer` is used rather than multiple `useState` for the main `App` (see `ACTIONS` and `reducer` in [src/App.jsx](src/App.jsx#L1-L80)). Follow the same pattern for related features.
- Action objects include a `type` string constant and payload fields (example: `type: ACTIONS.HANDLE_SLIDER_INPUT`, `fieldName`, `payload`). Use the same shape for new actions.
- Date handling: always treat `state.date` as a `moment` instance; use `state.date.clone()` before mutating to avoid shared-state bugs.
- Inputs: slider input uses `name` to determine which field to set — replicate this name-driven pattern when adding form controls.
- Asset imports: static root assets can be imported via `/vite.svg` (root) or relative `./assets/...` as used in [src/App.jsx](src/App.jsx#L1-L20).

4. Linting & config nuances

- ESLint config file: [eslint.config.js](eslint.config.js). Note rule: `no-unused-vars` ignores variables matching `^[A-Z_]` (this allows exported constants and intentionally unused items). Mirror this when adding new top-level constants.
- Project uses `@vitejs/plugin-react` and `@tailwindcss/vite` in [vite.config.js](vite.config.js#L1-L40) — follow this plugin pattern if changing build behavior.

5. Integration points & dependencies

- `moment` is the date library (dependency in `package.json`). Avoid mixing other date libs unless migrating fully.
- Tailwind is configured via the Vite plugin and styles imported in `src/index.css`.
- No test framework is present; changes should be manually validated in the dev server and via `npm run lint`.

6. Where to change common behaviors

- Change visual layout/styles: `src/App.css` and `src/index.css` (Tailwind utilities + small custom CSS).
- Change build/plugins: `vite.config.js`.
- Change npm scripts or dependencies: `package.json`.
- Change app logic/UI: `src/App.jsx` and any new components under `src/`.

7. Examples to reference when editing code

- Reducer & action patterns: [src/App.jsx](src/App.jsx#L1-L80).
- App entry and rendering: [src/main.jsx](src/main.jsx#L1-L20).
- Scripts and deps: [package.json](package.json#L1-L80).
- ESLint rules: [eslint.config.js](eslint.config.js#L1-L80).

8. Safety and expectations

- Keep changes minimal and consistent with existing patterns (useReducer, ACTIONS constants, Tailwind classes).
- Run `npm run lint` before proposing PRs; validate behavior locally with `npm run dev`.

If anything above is unclear or you'd like more detail (e.g., adding a testing setup, migrating off `moment`, or creating named components), say which area to expand and I will iterate.
