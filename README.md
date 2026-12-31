# Paryatech design workflow

One repo, two Next.js apps — a design app where screens live as code, and a
central panel where every pull request arrives as a version of a screen.

## Live

- **Design app** — https://vimaksh-design-workflow.vercel.app
  Home (three phases), design system, booking rounds, compare, playground.
- **Central panel** — https://vimaksh-design-workflow-kq54.vercel.app
  Every PR as a version of a screen: preview link, comments, pick, mark final.

Both apps link to each other in their navbar — one link is enough to reach
everything.

## What's where

    apps/design/app/
      page.tsx                               home — the three phases
      design-system/page.tsx                 tokens + Button / Badge / Input states
      screens/booking/page.tsx               every round and variation, pick / mark final
      screens/booking/VariationCard.tsx      one card (click = pick, small Open, Mark final)
      screens/booking/DecisionsProvider.tsx  optimistic decisions shared across cards
      screens/booking/round-1/v1a|v1b|v1c   round 1 variations
      screens/booking/round-1/compare        side-by-side compare, phone / desktop
      screens/booking/round-2/v2a            round 2 variation (opened via PR #1)
      playground/page.tsx                    final screens as one flow
      api/finals/route.ts                    read final decisions + resolve preview URL
      api/decisions/route.ts                 pick / final (exclusive rules)
      lib/supabase.ts                        Supabase client

    apps/panel/app/
      page.tsx                               PR list, summary bar, comments, pick / final
      api/prs/route.ts                       GitHub PRs + changed files → variations
      api/comments/route.ts                  GET / POST / PATCH comments and replies
      api/decisions/route.ts                 pick / final (exclusive rules)
      lib/supabase.ts                        Supabase client

    DECISIONS.md                             decisions, problems and fixes, day by day
    NOTE.md                                  one-page note: decisions, not finished, next

## How a version flows

1. Open a PR with a new variation (or a whole round) at
   `apps/design/app/screens/<screen>/round-<n>/<variation>/page.tsx`.
2. It appears in the panel automatically with its screen / round / variation,
   author, state, and the PR's Vercel preview link.
3. Reviewers open the preview, comment, reply, resolve.
4. Pick a variation to move it into the next round; mark one variation final.
5. The final variation appears in the playground as one step of the flow.

## Data model

Two Supabase tables hold everything the panel adds on top of GitHub:

    comments
      id, pr_number, variation, body, parent_id, resolved, author, created_at

    decisions
      id, pr_number, variation, decision ('picked' | 'final'), created_at
      unique (pr_number, variation, decision)

- A comment belongs to `(pr_number, variation)` — it stays with the variation
  even if the PR changes.
- `parent_id` null = top-level comment; non-null = reply.
- Decisions are exclusive: one picked per round (round parsed from the variation
  name, e.g. V1B → round 1), one final per screen. Enforced in the API.

Variations are not stored — they come from each open PR's changed file paths:

    apps/design/app/screens/<screen>/round-<n>/<variation>/page.tsx
        → screen, round, variation (e.g. booking, 2, V2A)

So a new screen or a new round needs no schema change: open a PR with a new
folder and it appears in the panel.

## Known cleanup

- The GitHub / Vercel lookup helpers are duplicated across a few API and server
  files rather than in a shared package. A shared `packages/lib` would be the
  next cleanup — kept duplicated here to keep the week's build readable.
- The screen page's rounds list is explicit (round 1 + round 2) rather than
  discovered from PRs. The data model already supports more.
- Pick does not create the next round's branch automatically — recorded in the
  panel; round 2 was created by hand from V1B.
- Auth and roles are intentionally left out (brief: leave out full login and
  roles). Comments are authored as "Reviewer".
- Pinning a comment to a screen spot, starting a variation from the panel, and
  comment notifications are the brief's "if time allows" items — not built.

## Development

Requires Node 20+.

    cd apps/design && npm run dev          # design app on :3000
    cd apps/panel && npm run dev -- -p 3001   # panel on :3001 (separate terminal)

Each app needs `.env.local` (gitignored) with:

    SUPABASE_URL=
    SUPABASE_ANON_KEY=
    GITHUB_TOKEN=
    VERCEL_TOKEN=

The same variables are set on both Vercel projects.
