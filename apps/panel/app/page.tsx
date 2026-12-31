"use client";

import { useEffect, useState } from "react";

type Variation = {
  screen: string;
  round: number;
  variation: string;
  previewPath: string;
  comments: { total: number; unresolved: number };
};

type PanelItem = {
  number: number;
  title: string;
  author: string;
  branch: string;
  state: string;
  url: string;
  previewUrl: string | null;
  variations: Variation[];
};

type Comment = {
  id: number;
  pr_number: number;
  variation: string;
  body: string;
  parent_id: number | null;
  resolved: boolean;
  author: string;
  created_at: string;
};

type Thread = Comment & { replies: Comment[] };

type Decision = {
  id?: number;
  pr_number: number;
  variation: string;
  decision: "picked" | "final";
};

function CommentsSection({
  pr,
  variation,
}: {
  pr: number;
  variation: string;
}) {
  const [threads, setThreads] = useState<Thread[] | null>(null);
  const [newBody, setNewBody] = useState("");
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [replyBody, setReplyBody] = useState("");

  const load = () => {
    fetch(`/api/comments?pr=${pr}&variation=${variation}`)
      .then((r) => r.json())
      .then((d) => setThreads(d.threads ?? []));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const post = async (body: string, parentId?: number) => {
    await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pr, variation, body, parentId }),
    });
    load();
  };

  const toggleResolved = async (id: number, resolved: boolean) => {
    await fetch("/api/comments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, resolved }),
    });
    load();
  };

  if (threads === null) {
    return (
      <div className="mt-3 text-xs text-[color:var(--color-muted)]">
        Loading comments…
      </div>
    );
  }

  return (
    <div className="mt-4 pt-4 border-t border-[color:var(--color-border)]">
      {threads.length === 0 && (
        <div className="text-xs text-[color:var(--color-muted)]">
          No comments yet. Be the first to give feedback.
        </div>
      )}

      <div className="space-y-3">
        {threads.map((t) => (
          <div
            key={t.id}
            className={`rounded-lg border p-3 text-sm ${
              t.resolved
                ? "border-[color:var(--color-border)] bg-[color:var(--color-bg)]"
                : "border-[color:var(--color-border)] bg-white border-l-2 border-l-[color:var(--color-accent)]"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[color:var(--color-muted)]">
                    {t.author}
                  </span>
                  {t.resolved && (
                    <span className="rounded-full bg-[color:var(--color-success)]/15 px-1.5 py-0.5 text-[10px] font-medium text-[color:var(--color-success)]">
                      Resolved
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[color:var(--color-text)]">{t.body}</p>
              </div>
              <button
                onClick={() => toggleResolved(t.id, !t.resolved)}
                className=" . "cursor-pointer " . shrink-0 rounded-md px-2 py-1 text-xs font-medium text-[color:var(--color-muted)] hover:bg-[color:var(--color-bg)] hover:text-[color:var(--color-text)] transition-colors . ""
              >
                {t.resolved ? "Mark unresolved" : "Mark resolved"}
              </button>
            </div>

            {t.replies.length > 0 && (
              <div className="mt-3 ml-3 space-y-2 border-l-2 border-[color:var(--color-border)] pl-3">
                {t.replies.map((r) => (
                  <div key={r.id} className="text-sm">
                    <span className="text-xs text-[color:var(--color-muted)]">
                      {r.author}
                    </span>
                    <p className="text-[color:var(--color-text)]">{r.body}</p>
                  </div>
                ))}
              </div>
            )}

            {replyTo === t.id ? (
              <div className="mt-3 flex gap-2">
                <input
                  value={replyBody}
                  onChange={(e) => setReplyBody(e.target.value)}
                  placeholder="Write a reply…"
                  className="flex-1 rounded-md border border-[color:var(--color-border)] bg-white px-2.5 py-1.5 text-sm text-[color:var(--color-text)] outline-none focus:border-[color:var(--color-primary)]"
                />
                <button
                  onClick={async () => {
                    if (!replyBody.trim()) return;
                    await post(replyBody, t.id);
                    setReplyBody("");
                    setReplyTo(null);
                  }}
                  className=" . "cursor-pointer " . rounded-md bg-[color:var(--color-primary)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[color:var(--color-primary-hover)] transition-colors . ""
                >
                  Reply
                </button>
                <button
                  onClick={() => {
                    setReplyTo(null);
                    setReplyBody("");
                  }}
                  className=" . "cursor-pointer " . rounded-md px-2 py-1.5 text-xs text-[color:var(--color-muted)] hover:text-[color:var(--color-text)] . ""
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setReplyTo(t.id)}
                className=" . "cursor-pointer " . mt-2 text-xs font-medium text-[color:var(--color-primary)] hover:underline . ""
              >
                Reply
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          value={newBody}
          onChange={(e) => setNewBody(e.target.value)}
          placeholder="Add a comment…"
          className="flex-1 rounded-md border border-[color:var(--color-border)] bg-white px-2.5 py-1.5 text-sm text-[color:var(--color-text)] outline-none focus:border-[color:var(--color-primary)]"
        />
        <button
          onClick={async () => {
            if (!newBody.trim()) return;
            await post(newBody);
            setNewBody("");
          }}
          className=" . "cursor-pointer " . rounded-md bg-[color:var(--color-primary)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[color:var(--color-primary-hover)] transition-colors . ""
        >
          Comment
        </button>
      </div>
    </div>
  );
}

function DecideButtons({
  pr,
  variation,
  decisions,
  onToggle,
}: {
  pr: number;
  variation: string;
  decisions: Decision[];
  onToggle: (pr: number, variation: string, kind: "picked" | "final") => void;
}) {
  const picked = decisions.some(
    (d) =>
      d.pr_number === pr && d.variation === variation && d.decision === "picked"
  );
  const final = decisions.some(
    (d) =>
      d.pr_number === pr && d.variation === variation && d.decision === "final"
  );

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      {picked && !final && (
        <span className="rounded-full bg-[color:var(--color-accent)] px-2.5 py-0.5 text-xs font-medium text-white">
          Picked
        </span>
      )}
      {final && (
        <span className="rounded-full bg-[color:var(--color-primary)] px-2.5 py-0.5 text-xs font-medium text-white">
          Final
        </span>
      )}
      <button
        onClick={() => onToggle(pr, variation, "picked")}
        className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
          picked
            ? "bg-[color:var(--color-accent)]/30 text-[color:var(--color-text)] hover:bg-[color:var(--color-accent)]/40"
            : "border border-[color:var(--color-border)] bg-white text-[color:var(--color-text)] hover:border-[color:var(--color-primary)]"
        }`}
      >
        {picked ? "Unpick" : "Pick for next round"}
      </button>
      <button
        onClick={() => onToggle(pr, variation, "final")}
        className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
          final
            ? "bg-[color:var(--color-primary)] text-white hover:bg-[color:var(--color-primary-hover)]"
            : "border border-[color:var(--color-border)] bg-white text-[color:var(--color-text)] hover:border-[color:var(--color-primary)]"
        }`}
      >
        {final ? "Unmark final" : "Mark final"}
      </button>
    </div>
  );
}

export default function PanelPage() {
  const [items, setItems] = useState<PanelItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openComments, setOpenComments] = useState<string | null>(null);
  const [decisions, setDecisions] = useState<Decision[]>([]);

  const loadDecisions = () => {
    fetch("/api/decisions")
      .then((r) => r.json())
      .then((d) => setDecisions(d.decisions ?? []));
  };

  useEffect(() => {
    fetch("/api/prs")
      .then((r) => r.json())
      .then((d) => {
        if (d.error) setError(d.error);
        else setItems(d.items);
      })
      .catch((e) => setError(String(e)));
    loadDecisions();
  }, []);

  const onToggle = (
    pr: number,
    variation: string,
    kind: "picked" | "final"
  ) => {
    const active = decisions.some(
      (d) =>
        d.pr_number === pr && d.variation === variation && d.decision === kind
    );
    const next = !active;

    // Optimistic update (exclusive rules matching API)
    setDecisions((prev) => {
      let nextArr = [...prev];
      if (kind === "final") {
        nextArr = nextArr.filter(
          (d) => d.decision !== "final" && d.decision !== "picked"
        );
        if (next) nextArr.push({ pr_number: pr, variation, decision: "final" });
        return nextArr;
      }
      // picked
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

    // Background network call
    fetch("/api/decisions", {
      method: next ? "POST" : "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pr, variation, decision: kind }),
    }).finally(() => loadDecisions());
  };

  if (error) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-2xl font-semibold">Central panel</h1>
        <p className="mt-4 text-sm text-[color:var(--color-danger)]">
          Error: {error}
        </p>
      </main>
    );
  }

  if (items === null) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-2xl font-semibold">Central panel</h1>
        <p className="mt-4 text-sm text-[color:var(--color-muted)]">
          Loading…
        </p>
      </main>
    );
  }

  const allVariations = items.flatMap((pr) =>
    pr.variations.map((v) => ({ pr: pr.number, ...v }))
  );
  const needsFeedback = allVariations.filter(
    (v) => v.comments.unresolved > 0
  ).length;
  const noFeedbackYet = allVariations.filter(
    (v) => v.comments.total === 0
  ).length;
  const pickedCount = allVariations.filter((v) =>
    decisions.some(
      (d) =>
        d.pr_number === v.pr &&
        d.variation === v.variation &&
        d.decision === "picked"
    )
  ).length;
  const finalCount = allVariations.filter((v) =>
    decisions.some(
      (d) =>
        d.pr_number === v.pr &&
        d.variation === v.variation &&
        d.decision === "final"
    )
  ).length;

  const stats = [
    {
      label: "Needs feedback",
      value: needsFeedback,
      hint: "unresolved comments",
      dot: "bg-[color:var(--color-danger)]",
      text: "text-[color:var(--color-danger)]",
    },
    {
      label: "No feedback yet",
      value: noFeedbackYet,
      hint: "waiting for review",
      dot: "bg-[color:var(--color-accent)]",
      text: "text-[color:var(--color-accent)]",
    },
    {
      label: "Picked",
      value: pickedCount,
      hint: "for next round",
      dot: "bg-[color:var(--color-text)]",
      text: "text-[color:var(--color-text)]",
    },
    {
      label: "Final",
      value: finalCount,
      hint: "in playground",
      dot: "bg-[color:var(--color-success)]",
      text: "text-[color:var(--color-success)]",
    },
  ];

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <header className="pb-6 border-b border-[color:var(--color-border)]">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
          <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--color-primary)]" />
          Central panel
        </div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          Pull requests as versions of a screen
        </h1>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-[color:var(--color-muted)]">
            Every pull request for the design app, with its variations and
            review status.
          </p>
          <a
            href="https://vimaksh-design-workflow.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[color:var(--color-primary)] hover:underline"
          >
            Open design app ↗
          </a>
        </div>
      </header>

      <section className="mt-6 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] shadow-sm">
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-y divide-[color:var(--color-border)] sm:divide-y-0 sm:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="p-4">
              <div className="flex items-center gap-1.5">
                <span className={`inline-block h-1.5 w-1.5 rounded-full ${s.dot}`} />
                <span className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--color-muted)]">
                  {s.label}
                </span>
              </div>
              <div className={`mt-2 text-3xl font-semibold tabular-nums ${s.text}`}>
                {s.value}
              </div>
              <div className="mt-0.5 text-xs text-[color:var(--color-muted)]">
                {s.hint}
              </div>
            </div>
          ))}
        </div>
      </section>

      {items.length === 0 && (
        <div className="mt-8 rounded-xl border border-dashed border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-8 text-sm text-[color:var(--color-muted)]">
          No open pull requests. Open one on the design app to see it here.
        </div>
      )}

      <div className="mt-6 space-y-4">
        {items.map((pr) => (
          <article
            key={pr.number}
            className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] shadow-sm overflow-hidden"
          >
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[color:var(--color-bg)] px-2 py-0.5 font-mono text-xs text-[color:var(--color-muted)]">
                      PR #{pr.number}
                    </span>
                    <span className="text-xs text-[color:var(--color-muted)]">
                      by {pr.author}
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-semibold tracking-tight">
                    {pr.title}
                  </h2>
                </div>
                <span className="shrink-0 rounded-full bg-[color:var(--color-success)]/15 px-2.5 py-0.5 text-xs font-medium text-[color:var(--color-success)]">
                  {pr.state}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {pr.variations.length === 0 ? (
                  <span className="text-xs text-[color:var(--color-muted)]">
                    No screen variations detected
                  </span>
                ) : (
                  pr.variations.map((v, i) => {
                    const key = `${pr.number}-${v.variation}`;
                    const href = pr.previewUrl
                      ? `${pr.previewUrl}/${v.previewPath}`
                      : null;
                    return (
                      <div
                        key={i}
                        className="rounded-lg border border-[color:var(--color-border)] bg-[color:var(--color-bg)]/50 p-4"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          {href ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group"
                            >
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-primary)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--color-primary)] group-hover:bg-[color:var(--color-primary)] group-hover:text-white transition-colors">
                                {v.screen} · Round {v.round} · {v.variation}
                                <span aria-hidden>↗</span>
                              </span>
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-primary)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--color-primary)]">
                              {v.screen} · Round {v.round} · {v.variation}
                            </span>
                          )}

                          {v.comments.total > 0 ? (
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                v.comments.unresolved > 0
                                  ? "bg-[color:var(--color-danger)]/15 text-[color:var(--color-danger)]"
                                  : "bg-[color:var(--color-bg)] text-[color:var(--color-muted)]"
                              }`}
                            >
                              {v.comments.unresolved > 0
                                ? `${v.comments.unresolved} unresolved`
                                : `${v.comments.total} resolved`}
                            </span>
                          ) : (
                            <span className="rounded-full bg-[color:var(--color-accent)]/20 px-2.5 py-0.5 text-xs font-medium text-[color:var(--color-text)]">
                              No feedback yet
                            </span>
                          )}

                          <button
                            onClick={() =>
                              setOpenComments(openComments === key ? null : key)
                            }
                            className="ml-auto cursor-pointer text-xs font-medium text-[color:var(--color-primary)] hover:underline"
                          >
                            {openComments === key
                              ? "Hide comments"
                              : v.comments.total > 0
                              ? `Comments (${v.comments.total})`
                              : "Comment"}
                          </button>
                        </div>

                        <DecideButtons
                          pr={pr.number}
                          variation={v.variation}
                          decisions={decisions}
                          onToggle={onToggle}
                        />

                        {openComments === key && (
                          <CommentsSection
                            pr={pr.number}
                            variation={v.variation}
                          />
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-[color:var(--color-border)] bg-[color:var(--color-bg)]/40 px-5 py-3">
              {pr.previewUrl && (
                <a
                  href={pr.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-[color:var(--color-primary)] px-3.5 py-1.5 text-sm font-medium text-white hover:bg-[color:var(--color-primary-hover)] transition-colors"
                >
                  Open design
                </a>
              )}
              <a
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[color:var(--color-muted)] hover:text-[color:var(--color-primary)]"
              >
                View pull request on GitHub →
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
