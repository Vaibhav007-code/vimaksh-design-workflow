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
        <Link href="/screens/booking/round-1/v1a" className="rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5 hover:border-[color:var(--color-primary)]">
          <div className="font-medium">Booking screen</div>
          <div className="text-sm text-[color:var(--color-muted)]">V1A · V1B · V1C</div>
        </Link>
        <Link href="/screens/booking/round-1/compare" className="rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5 hover:border-[color:var(--color-primary)]">
          <div className="font-medium">Compare round 1</div>
          <div className="text-sm text-[color:var(--color-muted)]">V1A · V1B · V1C side by side</div>
        </Link>
      </div>
    </main>
  );
}