import Link from "next/link";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase";
import VariationCard from "./VariationCard";
import { DecisionsProvider, type Decision } from "./DecisionsProvider";

export const instant = false;

const OWNER = "Vaibhav007-code";
const REPO = "vimaksh-design-workflow";

type VariationCardData = {
  name: string;
  pr: number;
  href: string | null;
  external?: boolean;
  note?: string;
};

async function gh(path: string, token?: string) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return res.json();
}

async function getPreviewUrl(branch: string): Promise<string | null> {
  const token = process.env.VERCEL_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch(
      `https://api.vercel.com/v7/deployments?branch=${encodeURIComponent(branch)}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const d =
      data.deployments?.find(
        (dep: any) => dep.state === "READY" || dep.readyState === "READY"
      ) ?? data.deployments?.[0];
    return d?.url ? `https://${d.url}` : null;
  } catch {
    return null;
  }
}

async function RoundsList() {
  const { data } = await supabase
    .from("decisions")
    .select("pr_number, variation, decision");

  const decisions: Decision[] = (data ?? []) as Decision[];

  const token = process.env.GITHUB_TOKEN;
  let v2aHref: string | null = null;
  try {
    const pr = await gh(`/repos/${OWNER}/${REPO}/pulls/1`, token);
    const branch = pr.head?.ref ?? "";
    const previewUrl = branch ? await getPreviewUrl(branch) : null;
    if (previewUrl) {
      v2aHref = `${previewUrl}/screens/booking/round-2/v2a`;
    }
  } catch {
    // leave null
  }

  const rounds: {
    round: number;
    title: string;
    description: string;
    variations: VariationCardData[];
  }[] = [
    {
      round: 1,
      title: "Round 1 — first set of variations",
      description:
        "Three directions to explore. Click a card to pick it and take it forward to Round 2.",
      variations: [
        { name: "V1A", pr: 0, href: "/screens/booking/round-1/v1a" },
        { name: "V1B", pr: 0, href: "/screens/booking/round-1/v1b" },
        { name: "V1C", pr: 0, href: "/screens/booking/round-1/v1c" },
      ],
    },
    {
      round: 2,
      title: "Round 2 — built from the picked variation",
      description:
        "A new round started from the variation picked in Round 1. More variations can be added here if needed.",
      variations: [
        {
          name: "V2A",
          pr: 1,
          href: v2aHref,
          external: true,
          note: "On PR #1",
        },
      ],
    },
  ];

  const isDecided = (variation: string, kind: "picked" | "final") =>
    decisions.some((d) => d.variation === variation && d.decision === kind);

  const pickedInRound1 = rounds[0].variations.find((v) =>
    isDecided(v.name, "picked")
  );

  return (
    <DecisionsProvider initial={decisions}>
      <div className="space-y-8">
        {rounds.map((r, ri) => (
          <div key={r.round}>
            <section className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--color-primary)] text-xs font-semibold text-white">
                      {r.round}
                    </span>
                    <h2 className="text-base font-semibold">{r.title}</h2>
                  </div>
                  <p className="mt-1.5 text-sm text-[color:var(--color-muted)] max-w-2xl">
                    {r.description}
                  </p>
                </div>
                {r.round === 2 && pickedInRound1 && (
                  <span className="rounded-full bg-[color:var(--color-accent)]/20 px-2.5 py-1 text-xs font-medium">
                    Started from {pickedInRound1.name}
                  </span>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {r.variations.map((v) => (
                  <VariationCard
                    key={v.name}
                    name={v.name}
                    pr={v.pr}
                    href={v.href}
                    external={v.external}
                    note={v.note}
                  />
                ))}
              </div>
            </section>

            {ri < rounds.length - 1 && (
              <div className="flex items-center justify-center py-3 text-[color:var(--color-muted)]">
                <span className="text-xs uppercase tracking-wider">
                  ↓ pick one to move to the next round ↓
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </DecisionsProvider>
  );
}

export default function BookingScreenPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
          <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
          Booking screen
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          How the booking screen moved through rounds
        </h1>
        <p className="mt-3 max-w-2xl text-[color:var(--color-muted)]">
          A screen moves on <strong>one picked variation at a time</strong>{" "}
          until it is final. Click a card to pick it for the next round, or mark
          it final to send it to the playground.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="text-sm text-[color:var(--color-muted)]">
            Loading rounds…
          </div>
        }
      >
        <RoundsList />
      </Suspense>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 rounded-lg bg-[color:var(--color-primary)] px-5 py-3 text-sm font-medium text-white hover:bg-[color:var(--color-primary-hover)]"
        >
          Go to playground <span aria-hidden>→</span>
        </Link>
        <Link
          href="/screens/booking/round-1/compare"
          className="inline-flex items-center gap-2 rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-5 py-3 text-sm font-medium hover:border-[color:var(--color-primary)]"
        >
          Compare Round 1 side by side
        </Link>
      </div>
    </main>
  );
}
