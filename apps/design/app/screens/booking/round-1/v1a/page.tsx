import { trip } from "../../data";

export default function V1A() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] p-6 text-[var(--color-text)]">
      <div className="mx-auto max-w-md rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <p className="text-sm text-[var(--color-muted)]">Your trip</p>
        <h1 className="mt-1 text-2xl font-semibold">{trip.destination}</h1>
        <p className="mt-1 text-[var(--color-muted)]">
          {trip.dates} · {trip.nights} nights · {trip.guests} guests
        </p>

        <div className="my-5 border-t border-[var(--color-border)]" />

        <p className="text-sm text-[var(--color-muted)]">Traveller details</p>
        <label className="mt-3 block text-sm">Full name</label>
        <input
          defaultValue={trip.traveller}
          className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2"
        />
        <label className="mt-3 block text-sm">Email</label>
        <input
          defaultValue={trip.email}
          className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2"
        />

        <div className="my-5 border-t border-[var(--color-border)]" />

        <div className="flex items-center justify-between">
          <span className="text-[var(--color-muted)]">Total</span>
          <span className="text-xl font-semibold">₹{trip.price.toLocaleString("en-IN")}</span>
        </div>

        <button className="mt-6 w-full rounded-lg bg-[var(--color-primary)] px-4 py-3 font-medium text-white hover:bg-[var(--color-primary-hover)]">
          Confirm booking
        </button>
      </div>
    </main>
  );
}
