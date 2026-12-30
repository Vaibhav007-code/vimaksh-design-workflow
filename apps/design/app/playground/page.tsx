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
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
          <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
          Phase 3 · Playground
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Final screens, one flow
        </h1>
        <p className="mt-4 text-sm text-[color:var(--color-muted)]">Loading…</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
            Phase 3 · Playground
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Final screens, one flow
          </h1>
          <p className="mt-2 max-w-xl text-[color:var(--color-muted)]">
            Every variation marked final in the panel arrives here, joined into
            one click-through flow that engineers can build from.
          </p>
        </div>

        <div className="rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-4 py-2.5 shadow-sm">
          <div className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
            Final screens
          </div>
          <div className="text-xl font-semibold tabular-nums">
            {finals.length}
          </div>
        </div>
      </header>

      {finals.length === 0 && (
        <div className="rounded-xl border border-dashed border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-10 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-bg)] text-[color:var(--color-muted)]">
            ○
          </div>
          <h2 className="mt-3 text-base font-semibold">No final screens yet</h2>
          <p className="mx-auto mt-1 max-w-md text-sm text-[color:var(--color-muted)]">
            Mark a variation as final in the Central panel (or on the booking
            screen page) and it will show up here as part of the flow.
          </p>
          <Link
            href="/screens/booking"
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[color:var(--color-primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[color:var(--color-primary-hover)]"
          >
            Go to booking screen →
          </Link>
        </div>
      )}

      {finals.length > 0 && (
        <div className="relative space-y-8">
          {finals.map((f, i) => {
            const href = f.previewUrl
              ? f.previewPath
                ? `${f.previewUrl}/${f.previewPath}`
                : f.previewUrl
              : f.previewPath;
            const external = Boolean(f.previewUrl);
            const isLast = i === finals.length - 1;

            const base = f.previewUrl
              ? `${f.previewUrl}/${f.previewPath ?? ""}`
              : f.previewPath ?? "";
            const iframeSrc = base ? `${base}?bare=1` : "";

            return (
              <div key={`${f.pr_number}-${f.variation}`} className="relative">
                {!isLast && (
                  <div
                    aria-hidden
                    className="absolute left-7 top-[72px] bottom-[-32px] w-px bg-[color:var(--color-border)]"
                  />
                )}

                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[color:var(--color-primary)] bg-[color:var(--color-surface)] text-base font-semibold text-[color:var(--color-primary)]">
                    {i + 1}
                  </div>

                  <div className="min-w-0 flex-1 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-lg font-semibold tracking-tight">
                            Booking · {f.variation}
                          </h2>
                          <span className="rounded-full bg-[color:var(--color-primary)] px-2.5 py-0.5 text-xs font-medium text-white">
                            Final
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[color:var(--color-muted)]">
                          Step {i + 1} of {finals.length} in the final flow
                        </p>
                      </div>

                      {href &&
                        (external ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md bg-[color:var(--color-primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[color:var(--color-primary-hover)] transition-colors"
                          >
                            Open final screen →
                          </a>
                        ) : (
                          <Link
                            href={href}
                            className="rounded-md bg-[color:var(--color-primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[color:var(--color-primary-hover)] transition-colors"
                          >
                            Open final screen →
                          </Link>
                        ))}
                    </div>

                    {iframeSrc && (
                      <div className="mt-5 overflow-hidden rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-bg)]">
                        <div className="flex items-center justify-between border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-3 py-2">
                          <span className="text-xs font-medium text-[color:var(--color-muted)]">
                            Live preview
                          </span>
                          {href && (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-medium text-[color:var(--color-primary)] hover:underline"
                            >
                              Open full size ↗
                            </a>
                          )}
                        </div>
                        <iframe
                          src={iframeSrc}
                          title={`Booking ${f.variation} final preview`}
                          className="h-[420px] w-full bg-white"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10 flex flex-wrap gap-3 border-t border-[color:var(--color-border)] pt-6">
        <Link
          href="/screens/booking"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-4 py-2.5 text-sm font-medium hover:border-[color:var(--color-primary)] transition-colors"
        >
          ← Back to booking screen
        </Link>
        <Link
          href="/screens/booking/round-1/compare"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-4 py-2.5 text-sm font-medium hover:border-[color:var(--color-primary)] transition-colors"
        >
          Compare Round 1
        </Link>
      </div>
    </main>
  );
}
