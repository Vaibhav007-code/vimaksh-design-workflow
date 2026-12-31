import { trip } from "../../data";

export default function V2B() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] p-6 text-[var(--color-text)]">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1.4fr_1fr]">
        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--color-muted)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-primary)]" />
            Booking · V2B
          </div>
          <h1 className="mt-2 text-xl font-semibold">Who is travelling?</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            We will use these details for the booking confirmation.
          </p>

          <label className="mt-5 block text-sm font-medium">Full name</label>
          <input
            defaultValue={trip.traveller}
            className="mt-1 w-full rounded-md border border-[var(--color-border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          />

          <label className="mt-4 block text-sm font-medium">Email</label>
          <input
            type="email"
            defaultValue="ananya@example.com"
            className="mt-1 w-full rounded-md border border-[var(--color-border)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          />

          <button className="mt-6 rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-primary-hover)]">
            Continue to payment
          </button>
        </section>

        <aside className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-muted)]">
            Trip summary
          </h2>
          <div className="mt-3 text-2xl font-semibold">Goa</div>
          <div className="text-sm text-[var(--color-muted)]">
            12 – 16 Mar 2027 · 4 nights · 2 guests
          </div>

          <div className="mt-6 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm">
            <div className="flex justify-between">
              <span>Stay</span>
              <span>₹28,500</span>
            </div>
            <div className="flex justify-between">
              <span>Activities</span>
              <span>₹6,000</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>₹4,000</span>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between border-t border-[var(--color-border)] pt-4">
            <span className="text-sm font-medium">Total</span>
            <span className="text-xl font-semibold">₹38,500</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
