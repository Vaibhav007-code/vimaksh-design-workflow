import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-3xl font-semibold">Paryatech design</h1>
      <p className="mt-2 text-[color:var(--color-muted)]">
        Working screens in code. Pick a section:
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/design-system" className="rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5 hover:border-[color:var(--color-primary)]">
          <div className="font-medium">Design system</div>
          <div className="text-sm text-[color:var(--color-muted)]">Tokens + components</div>
        </Link>
        <div className="rounded-lg border border-dashed border-[color:var(--color-border)] p-5 text-[color:var(--color-muted)] text-sm">
          Booking screen — coming next
        </div>
      </div>
    </main>
  );
}
