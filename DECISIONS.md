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



## Problem: the panel couldn't find the preview link

What we wanted: each pull request in the panel should have an "Open design"
button that opens that branch's live preview, so reviewers can see the new
screen before it is merged.

What went wrong: the panel needed the preview URL, but GitHub didn't have it
anywhere. We checked the PR comments (no Vercel bot comment), the commit
status (empty), and the deployments list (empty). So the panel had no way to
know the preview link from GitHub.

What we did: asked Vercel directly. The panel's API route now calls
https://api.vercel.com/v7/deployments?branch=<branch>, takes the ready
deployment's URL, and uses it. That needed a Vercel token (VERCEL_TOKEN),
kept in .env.local locally and in the panel project's environment variables
on Vercel.

One more thing: Vercel was not building previews for the PR branch at all.
The reason was the commit author email was the placeholder
your-email@example.com, which does not match a GitHub account. We rebased the
branch with the real email and the preview appeared.
