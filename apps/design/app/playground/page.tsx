"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Final = {
  pr_number: number;
  variation: string;
  decision: string;
  previewUrl: string | null;
  previewPath: string | null;
};

export default function PlaygroundPage() {
  const [finals, setFinals] = useState<Final[] | null>(null);

  useEffect(() => {
    fetch("/api/finals")
      .then((r) => r.json())
      .then((d) => setFinals(d.finals ?? []))
      .catch(() => setFinals([]));
  }, []);

  if (finals === null) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">Playground</h1>
        <p className="mt-4 text-sm text-[color:var(--color-muted)]">Loading…</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Playground</h1>
        <p className="mt-2 text-[color:var(--color-muted)]">
          Final screens joined into one flow.
        </p>
      </header>

      {finals.length === 0 && (
        <div className="rounded-xl border border-dashed border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-8 text-sm text-[color:var(--color-muted)]">
          No final screens yet. Mark a variation final in the panel and it will
          appear here.
        </div>
      )}

      <div className="space-y-6">
        {finals.map((f, i) => (
          <div
            key={`${f.pr_number}-${f.variation}`}
            className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-wide text-[color:var(--color-muted)]">
                  Step {i + 1} of {finals.length}
                </div>
                <div className="mt-1 text-lg font-semibold">
                  Booking · {f.variation} (final)
                </div>
              </div>
              {f.previewUrl ? (
                <a
                  href={
                    f.previewPath
                      ? `${f.previewUrl}/${f.previewPath}`
                      : f.previewUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-[color:var(--color-primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[color:var(--color-primary-hover)]"
                >
                  Open final screen →
                </a>
              ) : (
                <span className="text-xs text-[color:var(--color-muted)]">
                  Preview link unavailable
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Link
          href="/screens/booking"
          className="text-sm text-[color:var(--color-primary)] underline"
        >
          ← Back to booking screen
        </Link>
      </div>
    </main>
  );
}
