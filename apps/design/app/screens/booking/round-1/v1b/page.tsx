import { trip } from "../../data";

export default function V1B() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] p-6 text-[var(--color-text)]">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1.4fr_1fr]">
        <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <h1 className="text-xl font-semibold">Traveller details</h1>
          <label className="mt-4 block text-sm">Full name</label>
          <input
            defaultValue={trip.traveller}
            className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2"
          />
          <label className="mt-3 block text-sm">Email</label>
          <input
            defaultValue={trip.email}
            className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2"
          />
        </section>

        <aside className="h-fit rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <p className="text-sm text-[var(--color-muted)]">Trip summary</p>
          <h2 className="mt-1 text-2xl font-semibold">{trip.destination}</h2>
          <p className="mt-1 text-[var(--color-muted)]">
            {trip.dates} · {trip.nights} nights · {trip.guests} guests
          </p>
          <div className="my-4 border-t border-[var(--color-border)]" />
          <div className="flex items-center justify-between">
            <span className="text-[var(--color-muted)]">Total</span>
            <span className="text-xl font-semibold">₹{trip.price.toLocaleString("en-IN")}</span>
          </div>
          <button className="mt-5 w-full rounded-lg bg-[var(--color-primary)] px-4 py-3 font-medium text-white hover:bg-[var(--color-primary-hover)]">
            Confirm booking
          </button>
        </aside>
      </div>
    </main>
  );
}
