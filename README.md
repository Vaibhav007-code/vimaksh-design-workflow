# Vimaksh trial — design workflow

Monorepo with two Next.js apps:

- `apps/design` (port 3000) — design system, screens, compare, playground
- `apps/panel` (port 3001) — central panel: PR list, view, comments, decisions

## Run locally

Design app:
    cd apps/design && npm run dev

Panel app (separate terminal):
    cd apps/panel && npm run dev -- -p 3001
