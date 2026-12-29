# Decisions log

## Day 1
- Monorepo with two Next.js apps under `apps/` (design, panel). Matches brief literally.
- Design app on port 3000, panel on port 3001. Fully independent — no shared package for now.

## Stack decision
- Brief asked for React + TypeScript + Tailwind, stack otherwise my choice.
- Chose Next.js because it gives React + TS + Tailwind out of the box, plus API routes
  (needed for GitHub polling and comment storage) and one-click hosting on Vercel.
- Deliberately kept Next.js usage small: file-based routing, server components by default,
  `"use client"` only where state/events are needed, API routes for data.
  No middleware, no server actions, no auth, no caching config.

## Fix later (layout)
- Compare page: three cards sit at the far left, uneven white space on the right
- White space on the right of other pages (check globals.css and layout.tsx)
- Panel: choose one theme (light or dark) and set colours properly; dark mode currently makes some text unreadable


