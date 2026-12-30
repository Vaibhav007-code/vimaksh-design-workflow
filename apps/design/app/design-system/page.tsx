import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design system · Paryatech Design",
};

const swatches = [
  { name: "Primary", varName: "--color-primary", hex: "#0f5f6b", usage: "Main actions, selected states" },
  { name: "Primary hover", varName: "--color-primary-hover", hex: "#0c4d57", usage: "Hover state for primary" },
  { name: "Accent", varName: "--color-accent", hex: "#f4a259", usage: "Picked / attention" },
  { name: "Background", varName: "--color-bg", hex: "#f7f9fa", usage: "Page background" },
  { name: "Surface", varName: "--color-surface", hex: "#ffffff", usage: "Cards, inputs" },
  { name: "Text", varName: "--color-text", hex: "#16232e", usage: "Primary text" },
  { name: "Muted", varName: "--color-muted", hex: "#5b6b78", usage: "Secondary text" },
  { name: "Border", varName: "--color-border", hex: "#dde4e8", usage: "Card borders, dividers" },
  { name: "Success", varName: "--color-success", hex: "#2e7d5b", usage: "Approved, resolved" },
  { name: "Danger", varName: "--color-danger", hex: "#b3402f", usage: "Errors, unresolved" },
];

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-base font-semibold tracking-tight">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-[color:var(--color-muted)]">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

function StateLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
      {children}
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12 space-y-8">
      <header>
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
          <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
          Phase 1 · Design system
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Tokens and components
        </h1>
        <p className="mt-2 max-w-2xl text-[color:var(--color-muted)]">
          The foundation every screen is built from. Colours, type, spacing, and
          components are defined once here so every variation stays consistent.
        </p>
      </header>

      <Section
        title="Colours"
        description="Semantic colour tokens used across every screen."
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {swatches.map((s) => (
            <div
              key={s.varName}
              className="overflow-hidden rounded-lg border border-[color:var(--color-border)] bg-white"
            >
              <div className="h-20" style={{ background: `var(${s.varName})` }} />
              <div className="p-3 space-y-0.5">
                <div className="text-xs font-semibold">{s.name}</div>
                <div className="font-mono text-[10px] text-[color:var(--color-muted)]">
                  {s.varName}
                </div>
                <div className="font-mono text-[10px] text-[color:var(--color-muted)]">
                  {s.hex}
                </div>
                <div className="pt-1 text-[11px] text-[color:var(--color-muted)]">
                  {s.usage}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <div className="grid lg:grid-cols-2 gap-6">
        <Section
          title="Type"
          description="System UI font stack. Sizes used across the product."
        >
          <div className="space-y-5">
            <div>
              <StateLabel>Heading 1 · 30px semibold</StateLabel>
              <p className="text-3xl font-semibold tracking-tight">
                Book your next trip
              </p>
            </div>
            <div>
              <StateLabel>Heading 2 · 24px semibold</StateLabel>
              <p className="text-2xl font-semibold tracking-tight">
                Trip details
              </p>
            </div>
            <div>
              <StateLabel>Heading 3 · 20px semibold</StateLabel>
              <p className="text-xl font-semibold">Travellers</p>
            </div>
            <div>
              <StateLabel>Body · 16px regular</StateLabel>
              <p className="text-base">
                Choose a destination and dates to see available trips.
              </p>
            </div>
            <div>
              <StateLabel>Small · 14px muted</StateLabel>
              <p className="text-sm text-[color:var(--color-muted)]">
                Prices include taxes and fees.
              </p>
            </div>
          </div>
        </Section>

        <Section
          title="Spacing"
          description="Base scale of 4px — use these values for padding and margins."
        >
          <div className="flex flex-wrap items-end gap-8">
            {[4, 8, 16, 24, 32].map((n) => (
              <div key={n} className="text-center">
                <div
                  className="rounded bg-[color:var(--color-primary)]"
                  style={{ width: n, height: n }}
                />
                <div className="mt-2 font-mono text-xs text-[color:var(--color-muted)]">
                  {n}px
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section
        title="Button"
        description="Primary, secondary, and disabled states."
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <StateLabel>Default</StateLabel>
            <button className="rounded-md bg-[color:var(--color-primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[color:var(--color-primary-hover)] transition-colors">
              Continue
            </button>
          </div>
          <div>
            <StateLabel>Secondary</StateLabel>
            <button className="rounded-md border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-4 py-2 text-sm font-medium hover:bg-[color:var(--color-bg)] transition-colors">
              Back
            </button>
          </div>
          <div>
            <StateLabel>Disabled</StateLabel>
            <button
              disabled
              className="cursor-not-allowed rounded-md bg-[color:var(--color-primary)] px-4 py-2 text-sm font-medium text-white opacity-40"
            >
              Continue
            </button>
          </div>
        </div>
      </Section>

      <div className="grid lg:grid-cols-2 gap-6">
        <Section
          title="Badge"
          description="Status indicators for reviews and decisions."
        >
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-[color:var(--color-accent)]/20 px-2.5 py-1 text-xs font-medium">
              In review
            </span>
            <span className="rounded-full bg-[color:var(--color-success)]/15 px-2.5 py-1 text-xs font-medium text-[color:var(--color-success)]">
              Approved
            </span>
            <span className="rounded-full bg-[color:var(--color-danger)]/15 px-2.5 py-1 text-xs font-medium text-[color:var(--color-danger)]">
              Changes requested
            </span>
            <span className="rounded-full bg-[color:var(--color-primary)] px-2.5 py-1 text-xs font-medium text-white">
              Final
            </span>
          </div>
        </Section>

        <Section title="Input" description="Default, focused, and disabled.">
          <div className="grid gap-4 max-w-md">
            <div>
              <StateLabel>Default</StateLabel>
              <label className="block">
                <span className="text-sm font-medium">Destination</span>
                <input
                  type="text"
                  placeholder="e.g. Goa"
                  className="mt-1.5 w-full rounded-md border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-3 py-2 text-sm outline-none focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20 transition"
                />
              </label>
            </div>
            <div>
              <StateLabel>Disabled</StateLabel>
              <label className="block">
                <span className="text-sm font-medium">Disabled input</span>
                <input
                  type="text"
                  disabled
                  placeholder="Not editable"
                  className="mt-1.5 w-full cursor-not-allowed rounded-md border border-[color:var(--color-border)] bg-[color:var(--color-bg)] px-3 py-2 text-sm opacity-60"
                />
              </label>
            </div>
          </div>
        </Section>
      </div>
    </main>
  );
}
