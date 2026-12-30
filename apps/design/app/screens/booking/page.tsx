import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Decision = {
  pr_number: number;
  variation: string;
  decision: "picked" | "final";
};

type VariationCard = {
  name: string;
  href: string | null;
  picked: boolean;
  final: boolean;
};

const rounds: { round: number; variations: VariationCard[] }[] = [
  {
    round: 1,
    variations: [
      { name: "V1A", href: "/screens/booking/round-1/v1a", picked: false, final: false },
      { name: "V1B", href: "/screens/booking/round-1/v1b", picked: false, final: false },
      { name: "V1C", href: "/screens/booking/round-1/v1c", picked: false, final: false },
    ],
  },
  {
    round: 2,
    variations: [
      { name: "V2A", href: null, picked: false, final: false },
    ],
  },
];

export default async function BookingScreenPage() {
  const { data } = await supabase
    .from("decisions")
    .select("pr_number, variation, decision");

  const decisions: Decision[] = data ?? [];

  const isDecided = (variation: string, kind: "picked" | "final") =>
    decisions.some(
      (d) => d.variation === variation && d.decision === kind
    );

  const roundCards = rounds.map((r) => ({
    round: r.round,
    variations: r.variations.map((v) => ({
      ...v,
      picked: isDecided(v.name, "picked"),
      final: isDecided(v.name, "final"),
    })),
  }));

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Booking screen</h1>
        <p className="mt-2 text-[color:var(--color-muted)]">
          Every round and variation of this screen. The picked variation is
          highlighted; the final one goes to the playground.
        </p>
      </header>

      <div className="space-y-6">
        {roundCards.map((r) => (
          <section
            key={r.round}
            className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5"
          >
            <h2 className="text-sm font-semibold text-[color:var(--color-muted)] uppercase tracking-wide">
              Round {r.round}
            </h2>

            <div className="mt-4 flex flex-wrap gap-3">
              {r.variations.map((v) => {
                const classes = [
                  "rounded-lg border-2 px-5 py-4 min-w-[140px] text-left transition-colors",
                  v.final
                    ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white"
                    : v.picked
                    ? "border-[color:var(--color-primary)] bg-white"
                    : "border-[color:var(--color-border)] bg-white hover:border-[color:var(--color-primary)]",
                ].join(" ");

                const inner = (
                  <>
                    <div className="text-lg font-semibold">{v.name}</div>
                    <div
                      className={`text-xs mt-1 ${
                        v.final ? "text-white/80" : "text-[color:var(--color-muted)]"
                      }`}
                    >
                      {v.final
                        ? "Final · in playground"
                        : v.picked
                        ? "Picked for next round"
                        : "Open full size"}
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
