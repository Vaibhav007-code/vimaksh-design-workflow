import Link from "next/link";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase";

export const instant = false;

const OWNER = "Vaibhav007-code";
const REPO = "vimaksh-design-workflow";

type Decision = {
  pr_number: number;
  variation: string;
  decision: "picked" | "final";
};

type VariationCard = {
  name: string;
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

  const decisions: Decision[] = data ?? [];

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

  const rounds: { round: number; variations: VariationCard[] }[] = [
    {
      round: 1,
      variations: [
        { name: "V1A", href: "/screens/booking/round-1/v1a" },
        { name: "V1B", href: "/screens/booking/round-1/v1b" },
        { name: "V1C", href: "/screens/booking/round-1/v1c" },
      ],
    },
    {
      round: 2,
      variations: [
        {
          name: "V2A",
          href: v2aHref,
          external: true,
          note: "On PR #1",
        },
      ],
    },
  ];

  const isDecided = (variation: string, kind: "picked" | "final") =>
    decisions.some(
      (d) => d.variation === variation && d.decision === kind
    );

  return (
    <div className="space-y-6">
      {rounds.map((r) => (
        <section
          key={r.round}
          className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--color-bg)] text-xs font-semibold text-[color:var(--color-muted)]">
              {r.round}
            </span>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[color:var(--color-muted)]">
              Round {r.round}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {r.variations.map((v) => {
              const picked = isDecided(v.name, "picked");
              const final = isDecided(v.name, "final");

              const classes = [
                "rounded-lg border-2 px-5 py-4 min-w-[160px] text-left transition-colors",
                final
                  ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white"
                  : picked
                  ? "border-[color:var(--color-accent)] bg-white"
                  : v.href
                  ? "border-[color:var(--color-border)] bg-white hover:border-[color:var(--color-primary)]"
                  : "border-dashed border-[color:var(--color-border)] bg-[color:var(--color-bg)] opacity-70",
              ].join(" ");

              const inner = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-lg font-semibold">{v.name}</div>
                    {v.external && (
                      <span
                        className={`text-xs ${
                          final ? "text-white/80" : "text-[color:var(--color-muted)]"
                        }`}
                        aria-hidden
                      >
                        ↗
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-xs mt-1 ${
                      final ? "text-white/80" : "text-[color:var(--color-muted)]"
                    }`}
                  >
                    {final
                      ? "Final · in playground"
                      : picked
                      ? "Picked for next round"
                      : v.href
                      ? v.note
                        ? `Open preview · ${v.note}`
                        : "Open full size"
                      : "On PR #1 — open in panel"}
                  </div>
                </>
              );

              return v.href ? (
                v.external ? (
                  <a
                    key={v.name}
                    href={v.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link key={v.name} href={v.href} className={classes}>
                    {inner}
                  </Link>
                )
              ) : (
                <div key={v.name} className={classes}>
                  {inner}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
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
          Every round and variation
        </h1>
        <p className="mt-2 text-[color:var(--color-muted)]">
          The picked variation is highlighted; the final one goes to the
          playground.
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

      <div className="mt-10">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-5 py-3 text-sm font-medium hover:border-[color:var(--color-primary)]"
        >
          Go to playground <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}
