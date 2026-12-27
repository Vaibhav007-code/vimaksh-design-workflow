import { trip } from "../../data";

export default function V1C() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] pb-28 text-[var(--color-text)]">
      <header className="bg-[var(--color-primary)] px-6 py-8 text-white">
        <div className="mx-auto max-w-md">
          <p className="text-sm opacity-80">Your trip</p>
          <h1 className="mt-1 text-3xl font-semibold">{trip.destination}</h1>
          <p className="mt-1 opacity-90">
            {trip.dates} · {trip.nights} nights · {trip.guests} guests
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-md p-6">
        <h2 className="text-lg font-semibold">Traveller details</h2>
        <label className="mt-4 block text-sm">Full name</label>
        <input
          defaultValue={trip.traveller}
          className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-3"
        />
        <label className="mt-3 block text-sm">Email</label>
        <input
          defaultValue={trip.email}
          className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-3"
        />
      </section>

      <div className="fixed inset-x-0 bottom-0 border-t border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <div className="mx-auto flex max-w-md items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[var(--color-muted)]">Total</p>
            <p className="text-xl font-semibold">₹{trip.price.toLocaleString("en-IN")}</p>
          </div>
          <button className="rounded-lg bg-[var(--color-primary)] px-6 py-3 font-medium text-white hover:bg-[var(--color-primary-hover)]">
            Confirm booking
          </button>
        </div>
      </div>
    </main>
  );
}
