"use client";

import { useState } from "react";

const variations = [
  { id: "v1a", label: "V1A" },
  { id: "v1b", label: "V1B" },
  { id: "v1c", label: "V1C" },
];

const modes = {
  phone: { width: 390, height: 760, scale: 1 },
  desktop: { width: 1280, height: 1000, scale: 0.33 },
};

export default function Compare() {
  const [mode, setMode] = useState<"phone" | "desktop">("phone");
  const m = modes[mode];

  return (
    <main className="min-h-screen bg-[var(--color-bg)] p-6 text-[var(--color-text)]">
      <h1 className="text-2xl font-semibold">Booking screen, round 1</h1>

      <div className="mt-4 flex gap-2">
        {(["phone", "desktop"] as const).map((k) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            className={
              "rounded-lg border px-4 py-2 capitalize " +
              (mode === k
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--color-border)] bg-[var(--color-surface)]")
            }
          >
            {k}
          </button>
        ))}
      </div>

      <div className="mt-6 flex gap-6 overflow-x-auto pb-4">
        {variations.map((v) => (
          <div key={v.id} className="shrink-0">
            <p className="mb-2 font-medium">{v.label}</p>
            <div
              className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white"
              style={{ width: m.width * m.scale, height: m.height * m.scale }}
            >
              <iframe
                src={`/screens/booking/round-1/${v.id}`}
                title={v.label}
                style={{
                  width: m.width,
                  height: m.height,
                  transform: `scale(${m.scale})`,
                  transformOrigin: "top left",
                  border: 0,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
