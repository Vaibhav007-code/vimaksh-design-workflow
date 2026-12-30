"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const variations = [
  { id: "v1a", label: "V1A" },
  { id: "v1b", label: "V1B" },
  { id: "v1c", label: "V1C" },
];

const MODES = {
  phone: { width: 390, height: 760 },
  desktop: { width: 1280, height: 900 },
};

function Frame({
  src,
  mode,
}: {
  src: string;
  mode: "phone" | "desktop";
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = () => {
      const target = MODES[mode];
      const available = el.clientWidth;
      const maxScale =
        mode === "desktop" ? available / target.width : Math.min(available / target.width, 1);
      setScale(maxScale);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode]);

  const m = MODES[mode];
  const frameW = m.width * scale;
  const frameH = m.height * scale;

  return (
    <div
      ref={wrapRef}
      className="w-full flex justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-2"
    >
      <div
        className="overflow-hidden rounded-lg border border-[var(--color-border)] bg-white shadow-sm"
        style={{ width: frameW, height: frameH }}
      >
        <iframe
          src={src}
          title={src}
          style={{
            width: m.width,
            height: m.height,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            border: 0,
          }}
        />
      </div>
    </div>
  );
}

export default function Compare() {
  const [mode, setMode] = useState<"phone" | "desktop">("desktop");

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
            Compare · Round 1
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            V1A · V1B · V1C side by side
          </h1>
          <p className="mt-1 text-sm text-[color:var(--color-muted)]">
            Same Goa trip data, same design tokens — three different directions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-1">
            {(["phone", "desktop"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setMode(k)}
                className={
                  "rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors " +
                  (mode === k
                    ? "bg-[var(--color-primary)] text-white"
                    : "text-[var(--color-muted)] hover:text-[var(--color-text)]")
                }
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {variations.map((v) => (
          <section key={v.id} className="flex flex-col">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-semibold">{v.label}</h2>
              <Link
                href={`/screens/booking/round-1/${v.id}`}
                className="text-xs font-medium text-[color:var(--color-primary)] hover:underline"
              >
                Open full size →
              </Link>
            </div>
            <Frame src={`/screens/booking/round-1/${v.id}`} mode={mode} />
          </section>
        ))}
      </div>
    </main>
  );
}
