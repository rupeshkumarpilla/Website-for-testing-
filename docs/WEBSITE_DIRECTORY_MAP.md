# HONIESH Website Directory Map

This document maps the architectural structure of the HONIESH website, including source code, assets, backend, and documentation.

## Root Directory
- `CLAUDE.md` — Project instructions and source of truth.
- `package.json` — Frontend dependencies (React 19, Vite 8).
- `vite.config.js` — Build configuration.
- `.claude/` — Specialist agent definitions and skills.
- `docs/` — Project documentation and audit reports.

## Source Code (`src/`)
- `src/components/`
  - `layout/` — Site-wide structural components (`SiteHeader`, `SiteFooter`, `SiteLayout`).
  - `navigation/` — **[NEW]** Redesigned liquid-glass navigation components.
  - `sections/` — Page-specific section components.
  - `ui/` — Reusable primitive components (`Button`, `Card`, `TextField`).
  - `3d/` — **[NEW]** Honeycomb canvas and Three.js integration.
- `src/pages/` — Page components mapped to `routeManifest.js`.
- `src/config/` — Routing, site metadata, and global constants.
- `src/data/` — Static content for products, flavours, and editorial articles.
- `src/styles/` — CSS layers (tokens, base, layout, components).
- `src/hooks/` — Custom React hooks (e.g., `useScrollProgress`).
- `src/utils/` — Helper functions and routing logic.

## Assets
- `src/assets/images/` — Editorial and product imagery.
- `src/assets/icons/` — Brand marks and UI icons.
- `src/assets/fonts/` — Premium typography assets.
- `src/assets/3d/` — **[NEW]** Blender source files (`.blend`).
- `public/models/` — **[NEW]** Optimized 3D deliverables (`.glb`).
- `public/textures/` — **[NEW]** Texture maps for 3D assets.
- `public/images/` — Publicly served static images.

## Backend (`backend/`)
- `backend/` — Minimal Node.js/FastAPI foundation (health check, enquiry validation).

## Documentation (`docs/`)
- `docs/backend/` — API contracts, architecture, and deployment plans.
- `docs/audit/` — Website content and asset inventories.
