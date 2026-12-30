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

## Comments: storage and shape

What we wanted: leave a comment on a variation, reply to it, and mark it
resolved. A comment stays with the variation it was made on.

What we did: stored comments in Supabase (Postgres). One table:

  comments
    id, pr_number, variation, body, parent_id, resolved, author, created_at

- A comment belongs to (pr_number, variation) - that is what "stays with the
  variation" means, even if the PR is updated later.
- parent_id is null for a top-level comment; a non-null parent_id is a reply.
- resolved is a boolean on the top-level comment.
- author is hardcoded to "Reviewer" for the demo (no login - the brief says
  leave out roles).

API: /api/comments
- GET ?pr=1&variation=V2A -> threads (top-level with replies nested)
- POST { pr, variation, body, parentId? } -> new comment or reply
- PATCH { id, resolved } -> resolve or unresolve

Two setup things that bit us:
- Supabase no longer auto-grants new tables to the anon role. Needed
  grant select, insert, update on public.comments to anon, authenticated;
  plus grant usage, select on sequences (for the identity id column).
  Without it: "permission denied for table comments".
- The Supabase client helper (lib/supabase.ts) ended up nested in the wrong
  folder once (apps/panel/apps/panel/lib) because a command ran from inside
  apps/panel with an apps/panel prefix. Moved to apps/panel/lib/supabase.ts.

UI: under each variation pill there is a "Comments" toggle. It expands an
inline thread list with Reply and Resolve buttons and an input for a new
comment. One variation's comments open at a time.

## Decide actions: picked and final

- One more Supabase table: decisions
    id, pr_number, variation, decision ('picked' | 'final'), created_at
  Unique on (pr_number, variation, decision) so a variation is picked once
  and marked final once.
- API /api/decisions:
    GET ?pr=1 -> list decisions
    POST { pr, variation, decision } -> set (upsert)
    DELETE { pr, variation, decision } -> unset
- On the panel, under each variation pill: Pick for next round and Mark final
  buttons, with an amber badge for picked and a teal badge for final.
- RLS gotcha: upsert does an update, and we had select/insert/delete policies
  but not update. Added a public update policy on decisions.
- Panel theme fixed: globals.css now sets explicit light colours for html/body
  and ignores the OS dark mode, so text and backgrounds always contrast.
