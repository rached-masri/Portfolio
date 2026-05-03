# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Portfolio (`artifacts/portfolio`)
- Personal portfolio website for Rached Masri (QA Engineer)
- React + Vite + Tailwind CSS + Framer Motion
- Single-page app at `/` with 7 sections: Hero, About, Skills, Experience, Projects, Education, Contact
- Dark navy theme with electric cyan accents
- Sticky navbar with active section highlighting
- Scroll-triggered animations via framer-motion
- No backend — frontend-only

### API Server (`artifacts/api-server`)
- Express 5 backend at `/api`
- Shared backend service for the monorepo

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
