const swatches = [
  { name: "Primary", varName: "--color-primary" },
  { name: "Primary hover", varName: "--color-primary-hover" },
  { name: "Accent", varName: "--color-accent" },
  { name: "Background", varName: "--color-bg" },
  { name: "Surface", varName: "--color-surface" },
  { name: "Text", varName: "--color-text" },
  { name: "Muted", varName: "--color-muted" },
  { name: "Border", varName: "--color-border" },
  { name: "Success", varName: "--color-success" },
  { name: "Danger", varName: "--color-danger" },
];

export default function DesignSystemPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 space-y-16">
      <header>
        <h1 className="text-3xl font-semibold">Design system</h1>
        <p className="text-[color:var(--color-muted)] mt-2">
          Tokens and components every screen is built from.
        </p>
      </header>

      <section>
        <h2 className="text-xl font-semibold mb-4">Colours</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {swatches.map((s) => (
            <div key={s.varName} className="rounded-lg overflow-hidden border border-[color:var(--color-border)] bg-[color:var(--color-surface)]">
              <div className="h-16" style={{ background: `var(${s.varName})` }} />
              <div className="p-2 text-xs">
                <div className="font-medium">{s.name}</div>
                <div className="text-[color:var(--color-muted)]">{s.varName}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Type</h2>
        <div className="space-y-3">
          <p className="text-3xl font-semibold">Heading 1 — 30px semibold</p>
          <p className="text-2xl font-semibold">Heading 2 — 24px semibold</p>
          <p className="text-xl font-semibold">Heading 3 — 20px semibold</p>
          <p className="text-base">Body — 16px regular. Used for most content.</p>
          <p className="text-sm text-[color:var(--color-muted)]">Small / muted — 14px.</p>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Spacing</h2>
        <div className="flex items-end gap-6">
          {[4, 8, 16, 24, 32].map((n) => (
            <div key={n} className="text-center">
              <div className="bg-[color:var(--color-primary)]" style={{ width: n, height: n }} />
              <div className="text-xs mt-2 text-[color:var(--color-muted)]">{n}px</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-6">Components</h2>

        <div className="mb-10">
          <h3 className="text-sm font-medium mb-3 text-[color:var(--color-muted)]">Button</h3>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 rounded-md bg-[color:var(--color-primary)] text-white text-sm font-medium hover:bg-[color:var(--color-primary-hover)]">
              Default
            </button>
            <button disabled className="px-4 py-2 rounded-md bg-[color:var(--color-primary)] text-white text-sm font-medium opacity-40 cursor-not-allowed">
              Disabled
            </button>
            <button className="px-4 py-2 rounded-md border border-[color:var(--color-border)] bg-[color:var(--color-surface)] text-sm font-medium">
              Secondary
            </button>
          </div>
        </div>

        <div className="mb-10">
          <h3 className="text-sm font-medium mb-3 text-[color:var(--color-muted)]">Badge</h3>
          <div className="flex flex-wrap gap-3">
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[color:var(--color-accent)]/20 text-[color:var(--color-text)]">In review</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[color:var(--color-success)]/15 text-[color:var(--color-success)]">Approved</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[color:var(--color-danger)]/15 text-[color:var(--color-danger)]">Changes requested</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[color:var(--color-primary)] text-white">Final</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-3 text-[color:var(--color-muted)]">Input</h3>
          <div className="grid gap-4 max-w-sm">
            <label className="block">
              <span className="text-sm font-medium">Destination</span>
              <input
                type="text"
                placeholder="e.g. Goa"
                className="mt-1 w-full rounded-md border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[color:var(--color-primary)]"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Disabled input</span>
              <input
                type="text"
                disabled
                placeholder="Not editable"
                className="mt-1 w-full rounded-md border border-[color:var(--color-border)] bg-[color:var(--color-bg)] px-3 py-2 text-sm opacity-60 cursor-not-allowed"
              />
            </label>
          </div>
        </div>
      </section>
    </main>
  );
}
