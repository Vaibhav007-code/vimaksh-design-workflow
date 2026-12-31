# Paryatech design workflow — one-page note

## What this is

One repo with two Next.js apps:

- **Design app** — `https://vimaksh-design-workflow.vercel.app`
  Design system, booking screen rounds and variations, compare, playground.
- **Central panel** — `https://vimaksh-design-workflow-kq54.vercel.app`
  Every pull request as a version of a screen: preview link, comments, pick, final.

Repo: `https://github.com/Vaibhav007-code/vimaksh-design-workflow`

## Try it

- Design app: https://vimaksh-design-workflow.vercel.app
- Central panel: https://vimaksh-design-workflow-kq54.vercel.app

The panel lists PR #1 (Booking · Round 2 · V2A). Click the variation pill to
open its preview, open Comments to see the thread, Pick / Mark final, and the
final screen appears in the Playground.

## Main decisions

**Stack.** React + TypeScript + Tailwind as asked, in Next.js (App Router) —
chosen for its API routes (GitHub, Vercel, Supabase calls) and one-step Vercel
hosting. Next.js usage kept deliberately small: file routing, server components
by default, `"use client"` only for interactive parts, no middleware, auth, or
caching config.

**PR → version, automatically.** The panel's `/api/prs` fetches open PRs from
GitHub and reads each PR's changed files. Paths match
`screens/<screen>/round-<n>/<variation>/page.tsx`, which becomes the variation
row (e.g. `booking · Round 2 · V2A`). One PR can add a variation or a whole
round. New commits on the PR update that version; an earlier round is never
overwritten because each round has its own folder.

**Preview links come from Vercel, not GitHub.** GitHub's API had no deployment
record, status, or bot comment to read the preview URL from. The panel calls
the Vercel API directly (`/v7/deployments?branch=<branch>`) and takes the
READY deployment's URL. Each variation links to
`<previewUrl>/screens/<screen>/round-<n>/<variation>`.

**Comments and decisions live in Supabase** (Postgres), not in the PR thread,
so they survive PR updates and stay attached to the variation:

- `comments (pr_number, variation, body, parent_id, resolved, author)`
  — one level of replies, resolved on the top-level comment.
- `decisions (pr_number, variation, decision)` where decision is `picked` or
  `final`. Unique on `(pr_number, variation, decision)`.

**One picked per round, one final per screen.** The diagram says a screen moves
on one picked variation at a time until it is final. The decisions API enforces
it: marking a variation final clears previous finals and picked; picking a
variation clears other picks in the same round (round parsed from the variation
name). The screen page and the panel share the same rules and update
optimistically, so the conflicting card clears in the same frame as the click.

**The screen page is the map.** `/screens/booking` shows every round and
variation. Clicking a card picks it for the next round; a small "Open ↗" button
opens the full-size screen; "Mark final" sends it to the playground. Picked and
final are clearly distinct (amber fill vs. solid teal).

**Playground shows the final flow.** It reads final decisions, resolves the PR
preview (or the local route for variations on `main`), and shows each final as a
numbered step with a live embedded preview. Variations on a PR open via the
preview URL; variations on `main` open via their local route.

## What isn't finished

- **Picking a variation does not create the next round's branch automatically.**
  The panel records the pick; round 2 was created by hand from V1B and opened as
  PR #1. This is the one open point I asked Pragyam about.
- **V2B / extra round-2 variations were not added.** The brief asked for at least
  one more round; one variation in round 2 (V2A) was enough to prove the flow,
  but the screen page's round list is currently hardcoded rather than discovered
  from PRs.
- **"If time allows" items were left out:** pinning a comment to a spot on the
  screen, starting a new variation from the panel, and a notice when someone
  comments.
- **Auth and roles were left out**, as the brief allowed. Comments are authored
  as "Reviewer".
- The panel only lists open PRs — merged or closed rounds don't appear in the
  panel (the screen page still shows every round and variation). Surfacing
  closed PRs in the panel would be the next step.

## What I would do next

1. Create the next round's branch from a picked variation from the panel (the
   open question).
2. Discover rounds and variations from the repo instead of the hardcoded list on
   the screen page, so merged rounds and extra variations appear automatically.
3. Move the decision writes behind a small server-side check (currently the
   anon Supabase key with open RLS, fine for this trial, not for production).
4. Add comment notifications and comment pinning.
5. Add a lightweight "reviewer" identity so comments and decisions show who made
   them.

## Notes on the build

- The repo is one monorepo, two independent Next.js apps under `apps/`, no
  shared package. `DECISIONS.md` in the repo root records each problem, fix and
  decision as they happened, including the Vercel preview email fix and the
  Supabase RLS/grant steps.
- All six Friday steps run on the hosted links.
