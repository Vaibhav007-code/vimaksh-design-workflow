import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
        <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
        Paryatech Design
      </div>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        Working screens in code
      </h1>
      <p className="mt-3 max-w-2xl text-[color:var(--color-muted)]">
        One screen moves through rounds of variations until it is final. Every
        version arrives here from a pull request, and is reviewed and decided in
        the central panel.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/design-system"
          className="group rounded-xl border border-[color:var(--color-border)] border-t-4 border-t-[color:var(--color-primary)] bg-[color:var(--color-surface)] p-5 shadow-sm hover:border-[color:var(--color-primary)] transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[color:var(--color-primary)]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[color:var(--color-primary)]">
              Phase 1
            </span>
          </div>
          <div className="mt-3 text-lg font-semibold group-hover:text-[color:var(--color-primary)]">
            Design system
          </div>
          <div className="mt-1 text-sm text-[color:var(--color-muted)]">
            Tokens and finished components every screen is built from.
          </div>
        </Link>

        <Link
          href="/screens/booking"
          className="group rounded-xl border border-[color:var(--color-border)] border-t-4 border-t-[color:var(--color-accent)] bg-[color:var(--color-surface)] p-5 shadow-sm hover:border-[color:var(--color-accent)] transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[color:var(--color-accent)]/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[color:var(--color-text)]">
              Phase 2
            </span>
          </div>
          <div className="mt-3 text-lg font-semibold group-hover:text-[color:var(--color-primary)]">
            Booking screen — rounds
          </div>
          <div className="mt-1 text-sm text-[color:var(--color-muted)]">
            Every round and variation, with the picked and final highlighted.
          </div>
        </Link>

        <Link
          href="/screens/booking/round-1/compare"
          className="group rounded-xl border border-[color:var(--color-border)] border-t-4 border-t-[color:var(--color-success)] bg-[color:var(--color-surface)] p-5 shadow-sm hover:border-[color:var(--color-success)] transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[color:var(--color-success)]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[color:var(--color-success)]">
              Round 1
            </span>
          </div>
          <div className="mt-3 text-lg font-semibold group-hover:text-[color:var(--color-primary)]">
            Compare V1A · V1B · V1C
          </div>
          <div className="mt-1 text-sm text-[color:var(--color-muted)]">
            Side by side, at phone and desktop width.
          </div>
        </Link>

        <Link
          href="/playground"
          className="group rounded-xl border border-[color:var(--color-border)] border-t-4 border-t-[color:var(--color-text)]/50 bg-[color:var(--color-surface)] p-5 shadow-sm hover:border-[color:var(--color-primary)] transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[color:var(--color-bg)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[color:var(--color-muted)]">
              Phase 3
            </span>
          </div>
          <div className="mt-3 text-lg font-semibold group-hover:text-[color:var(--color-primary)]">
            Playground
          </div>
          <div className="mt-1 text-sm text-[color:var(--color-muted)]">
            Final screens joined into one flow.
          </div>
        </Link>

        <a
          href="https://vimaksh-design-workflow-kq54.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-xl border border-[color:var(--color-primary)]/40 border-t-4 border-t-[color:var(--color-primary)] bg-[color:var(--color-primary)]/5 p-5 shadow-sm hover:border-[color:var(--color-primary)] transition-colors sm:col-span-2"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[color:var(--color-primary)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Central panel
                </span>
                <span className="text-xs text-[color:var(--color-primary)]" aria-hidden>
                  ↗
                </span>
              </div>
              <div className="mt-3 text-lg font-semibold text-[color:var(--color-primary)]">
                Review, comment, pick and mark final
              </div>
              <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                Every pull request arrives here automatically with its preview
                link, comments and decisions.
              </div>
            </div>
          </div>
        </a>
      </div>
    </main>
  );
}
