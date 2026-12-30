import Link from "next/link";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase";

export const instant = false;

type Decision = {
  pr_number: number;
  variation: string;
  decision: "picked" | "final";
};

type VariationCard = {
  name: string;
  href: string | null;
};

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
      { name: "V2A", href: null },
    ],
  },
];

async function RoundsList() {
  const { data } = await supabase
    .from("decisions")
    .select("pr_number, variation, decision");

  const decisions: Decision[] = data ?? [];

  const isDecided = (variation: string, kind: "picked" | "final") =>
    decisions.some(
      (d) => d.variation === variation && d.decision === kind
    );

  return (
    <div className="space-y-6">
      {rounds.map((r) => (
        <section
          key={r.round}
          className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5"
        >
          <h2 className="text-sm font-semibold text-[color:var(--color-muted)] uppercase tracking-wide">
            Round {r.round}
          </h2>

          <div className="mt-4 flex flex-wrap gap-3">
            {r.variations.map((v) => {
              const picked = isDecided(v.name, "picked");
              const final = isDecided(v.name, "final");

              const classes = [
                "rounded-lg border-2 px-5 py-4 min-w-[140px] text-left transition-colors",
                final
                  ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white"
                  : picked
                  ? "border-[color:var(--color-primary)] bg-white"
                  : v.href
                  ? "border-[color:var(--color-border)] bg-white hover:border-[color:var(--color-primary)]"
                  : "border-dashed border-[color:var(--color-border)] bg-[color:var(--color-bg)] opacity-70",
              ].join(" ");

              const inner = (
                <>
                  <div className="text-lg font-semibold">{v.name}</div>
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
                      ? "Open full size"
                      : "On PR #1 — open in panel"}
                  </div>
                </>
              );

              return v.href ? (
                <Link key={v.name} href={v.href} className={classes}>
                  {inner}
                </Link>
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
        <h1 className="text-3xl font-semibold tracking-tight">Booking screen</h1>
        <p className="mt-2 text-[color:var(--color-muted)]">
          Every round and variation of this screen. The picked variation is
          highlighted; the final one goes to the playground.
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
          className="inline-block rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-5 py-3 text-sm font-medium hover:border-[color:var(--color-primary)]"
        >
          Go to playground →
        </Link>
      </div>
    </main>
  );
}
