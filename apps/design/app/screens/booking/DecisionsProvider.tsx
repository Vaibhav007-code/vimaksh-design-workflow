"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useState,
  useTransition,
  ReactNode,
} from "react";

export type Decision = {
  pr_number: number;
  variation: string;
  decision: "picked" | "final";
};

type Ctx = {
  decisions: Decision[];
  toggle: (pr: number, variation: string, kind: "picked" | "final") => void;
  isPending: boolean;
};

const DecisionsContext = createContext<Ctx | null>(null);

export function useDecisions() {
  const ctx = useContext(DecisionsContext);
  if (!ctx) throw new Error("useDecisions must be inside DecisionsProvider");
  return ctx;
}

export function DecisionsProvider({
  initial,
  children,
}: {
  initial: Decision[];
  children: ReactNode;
}) {
  const router = useRouter();
  const [decisions, setDecisions] = useState<Decision[]>(initial);
  const [isPending, startTransition] = useTransition();

  const toggle = (pr: number, variation: string, kind: "picked" | "final") => {
    const active = decisions.some(
      (d) =>
        d.pr_number === pr && d.variation === variation && d.decision === kind
    );
    const next = !active;

    // 1. Optimistic update — clear conflicting entries in the same render
    setDecisions((prev) => {
      let nextArr = [...prev];

      if (kind === "final") {
        // clear all previous finals and all picked
        nextArr = nextArr.filter(
          (d) => d.decision !== "final" && d.decision !== "picked"
        );
        if (next) nextArr.push({ pr_number: pr, variation, decision: "final" });
        return nextArr;
      }

      // kind === "picked"
      const round = variation.match(/^V(\d+)/)?.[1];
      if (round) {
        nextArr = nextArr.filter(
          (d) =>
            !(
              d.decision === "picked" &&
              String(d.variation).startsWith(`V${round}`)
            )
        );
      }
      if (next) nextArr.push({ pr_number: pr, variation, decision: "picked" });
      return nextArr;
    });

    // 2. Network call in the background
    startTransition(async () => {
      try {
        await fetch("/api/decisions", {
          method: next ? "POST" : "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pr, variation, decision: kind }),
        });
        router.refresh();
      } catch {
        router.refresh();
      }
    });
  };

  return (
    <DecisionsContext.Provider value={{ decisions, toggle, isPending }}>
      {children}
    </DecisionsContext.Provider>
  );
}
