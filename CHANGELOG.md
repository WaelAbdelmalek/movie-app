# Project status

Stage 1 is complete: TMDB configuration now reads `REACT_APP_TMDB_API_KEY` from the local environment, and the real key is no longer hardcoded in the tracked API modules. Create React App embeds this value in the browser bundle, so it is not secret in a public frontend. Stages 2–7 have not started.

## Stage 1 — API keys and configuration security — 2026-12-07

### Modified files

- `src/Component/pages/main/Api.js`
  - Replaced the hardcoded key and duplicated base URL with imports from the shared TMDB configuration module. Request endpoints and app behavior were otherwise left unchanged.
  - Reason: keep credentials out of tracked source and make both request modules use one configuration point.
- `src/Component/pages/main/ApiDetails.js`
  - Replaced the hardcoded key and duplicated base URL with imports from the shared TMDB configuration module. Request endpoints and app behavior were otherwise left unchanged.
  - Reason: use the same central configuration as the list requests.
- `.gitignore`
  - Added broad `.env` and `.env.*` ignore patterns, then allowed `.env.example` to be tracked.
  - Reason: reduce the chance of committing a local environment file while keeping the safe placeholder example available.
- `README.md`
  - Added local TMDB key setup instructions and a warning that Create React App embeds `REACT_APP_*` variables into the browser bundle.
  - Reason: explain setup and accurately describe the public frontend limitation.

### New files

- `src/config/tmdb.js`
  - Exports the TMDB API base URL and reads the key from `process.env.REACT_APP_TMDB_API_KEY`, defaulting to an empty string when unset.
  - Connected to `Api.js` and `ApiDetails.js` through relative imports.
- `.env.example`
  - Contains only the placeholder `REACT_APP_TMDB_API_KEY=your_tmdb_api_key_here`.
  - Reason: show the expected variable name without including the existing key.
- `CHANGELOG.md`
  - Records the current stage status and this completed stage.

### Deleted files

- None.

### Checks and results

- `node --check src/config/tmdb.js` — passed (exit code 0).
- `node --check src/Component/pages/main/Api.js` — failed (exit code 1) because Node's built-in checker does not parse the existing JSX fragment in the component return. This is not a React/JSX build result.
- `node --check src/Component/pages/main/ApiDetails.js` — failed (exit code 1) for the same existing JSX parser limitation.
- `npm test -- --watchAll=false` — could not start; `react-scripts` is not recognized because this copy has no `node_modules` directory. No tests were run.
- `npm run build` — could not start; `react-scripts` is not recognized because this copy has no `node_modules` directory. Build success is unverified.
- Source-only checks — no hardcoded key assignment found; config module and both relative imports exist; `.env.example` contains the placeholder; ignore rules cover local environment files and exempt `.env.example`.
- No packages were installed.

### Remaining issues

- The real API key must be supplied locally in `.env.local` before API requests can authenticate.
- `REACT_APP_TMDB_API_KEY` is exposed in the built browser bundle and is not secret from end users. A public deployment needs an appropriately restricted key or a server-side proxy for a credential that must remain private.
- React build and tests remain unverified because dependencies are not installed.
- Stages 2–7 have not started.
