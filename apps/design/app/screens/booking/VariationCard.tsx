"use client";

import { useDecisions } from "./DecisionsProvider";

type Props = {
  name: string;
  pr: number;
  href: string | null;
  external?: boolean;
  note?: string;
};

export default function VariationCard({
  name,
  pr,
  href,
  external,
  note,
}: Props) {
  const { decisions, toggle, isPending } = useDecisions();
  const picked = decisions.some(
    (d) => d.pr_number === pr && d.variation === name && d.decision === "picked"
  );
  const final = decisions.some(
    (d) => d.pr_number === pr && d.variation === name && d.decision === "final"
  );

  const cardClasses = [
    "relative rounded-lg border-2 p-5 text-left transition-all duration-150 cursor-pointer select-none",
    final
      ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-white shadow-md"
      : picked
      ? "border-[color:var(--color-accent)] bg-[color:var(--color-accent)]/20 shadow-sm"
      : "border-[color:var(--color-border)] bg-white hover:border-[color:var(--color-primary)]/60",
  ].join(" ");

  return (
    <div
      className={cardClasses}
      onClick={() => toggle(pr, name, "picked")}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle(pr, name, "picked");
        }
      }}
      aria-label={picked ? `Unpick ${name}` : `Pick ${name}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">{name}</span>
            {picked && !final && (
              <span className="rounded-full bg-[color:var(--color-accent)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                Picked
              </span>
            )}
            {final && (
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
                Final
              </span>
            )}
          </div>
          <div
            className={`text-xs mt-1.5 ${
              final ? "text-white/80" : "text-[color:var(--color-muted)]"
            }`}
          >
            {final
              ? "In playground"
              : picked
              ? "Selected — click to unpick"
              : "Click card to pick for next round"}
          </div>
        </div>

        {href && (
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            onClick={(e) => e.stopPropagation()}
            className={`relative z-10 shrink-0 cursor-pointer rounded-md px-2 py-1 text-xs font-medium transition-colors ${
              final
                ? "bg-white/20 text-white hover:bg-white/30"
                : "border border-[color:var(--color-border)] bg-white text-[color:var(--color-muted)] hover:border-[color:var(--color-primary)] hover:text-[color:var(--color-primary)]"
            }`}
          >
            {external ? "Preview ↗" : "Open ↗"}
          </a>
        )}
      </div>

      {note && (
        <div
          className={`mt-2 text-[11px] ${
            final ? "text-white/70" : "text-[color:var(--color-muted)]"
          }`}
        >
          {note}
        </div>
      )}

      <div className="relative z-10 mt-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggle(pr, name, "final");
          }}
          disabled={isPending}
          className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            final
              ? "bg-white/20 text-white hover:bg-white/30"
              : "border border-[color:var(--color-border)] bg-white text-[color:var(--color-text)] hover:border-[color:var(--color-primary)]"
          }`}
        >
          {final ? `Unmark ${name} final` : `Mark ${name} final`}
        </button>
      </div>
    </div>
  );
}
