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
  id: number;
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
    return <div className="mt-3 text-xs text-gray-400">Loading comments…</div>;
  }

  return (
    <div className="mt-3 border-t border-gray-100 pt-3">
      {threads.length === 0 && (
        <div className="text-xs text-gray-400">No comments yet.</div>
      )}

      <div className="space-y-3">
        {threads.map((t) => (
          <div
            key={t.id}
            className={`rounded-md border p-3 text-sm ${
              t.resolved
                ? "border-gray-200 bg-gray-50"
                : "border-gray-200 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs text-gray-500">{t.author}</span>
                <p className="mt-1 text-gray-900">{t.body}</p>
              </div>
              <button
                onClick={() => toggleResolved(t.id, !t.resolved)}
                className="shrink-0 rounded px-2 py-0.5 text-xs font-medium text-gray-600 hover:bg-gray-100"
              >
                {t.resolved ? "Resolved" : "Resolve"}
              </button>
            </div>

            {t.replies.length > 0 && (
              <div className="mt-3 ml-4 space-y-2 border-l border-gray-200 pl-3">
                {t.replies.map((r) => (
                  <div key={r.id} className="text-sm">
                    <span className="text-xs text-gray-500">{r.author}</span>
                    <p className="text-gray-900">{r.body}</p>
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
                  className="flex-1 rounded border border-gray-300 px-2 py-1 text-sm text-gray-900"
                />
                <button
                  onClick={async () => {
                    if (!replyBody.trim()) return;
                    await post(replyBody, t.id);
                    setReplyBody("");
                    setReplyTo(null);
                  }}
                  className="rounded bg-teal-700 px-3 py-1 text-xs font-medium text-white"
                >
                  Reply
                </button>
                <button
                  onClick={() => {
                    setReplyTo(null);
                    setReplyBody("");
                  }}
                  className="rounded px-2 py-1 text-xs text-gray-500"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setReplyTo(t.id)}
                className="mt-2 text-xs text-teal-700 hover:underline"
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
          className="flex-1 rounded border border-gray-300 px-2 py-1 text-sm text-gray-900"
        />
        <button
          onClick={async () => {
            if (!newBody.trim()) return;
            await post(newBody);
            setNewBody("");
          }}
          className="rounded bg-teal-700 px-3 py-1 text-xs font-medium text-white"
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
  reload,
}: {
  pr: number;
  variation: string;
  decisions: Decision[];
  reload: () => void;
}) {
  const picked = decisions.some(
    (d) =>
      d.pr_number === pr && d.variation === variation && d.decision === "picked"
  );
  const final = decisions.some(
    (d) =>
      d.pr_number === pr && d.variation === variation && d.decision === "final"
  );

  const toggle = async (decision: "picked" | "final", active: boolean) => {
    if (active) {
      await fetch("/api/decisions", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pr, variation, decision }),
      });
    } else {
      await fetch("/api/decisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pr, variation, decision }),
      });
    }
    reload();
  };

  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      {picked && (
        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
          Picked for next round
        </span>
      )}
      {final && (
        <span className="rounded-full bg-teal-700 px-2 py-0.5 text-xs font-medium text-white">
          Final
        </span>
      )}
      <button
        onClick={() => toggle("picked", picked)}
        className={`rounded px-2 py-0.5 text-xs font-medium ${
          picked
            ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        {picked ? "Unpick" : "Pick for next round"}
      </button>
      <button
        onClick={() => toggle("final", final)}
        className={`rounded px-2 py-0.5 text-xs font-medium ${
          final
            ? "bg-teal-700 text-white hover:bg-teal-800"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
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

  if (error) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-2xl font-semibold">Central panel</h1>
        <p className="mt-4 text-sm text-red-600">Error: {error}</p>
      </main>
    );
  }

  if (items === null) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-2xl font-semibold">Central panel</h1>
        <p className="mt-4 text-sm text-gray-500">Loading…</p>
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

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-gray-900">Central panel</h1>
      <p className="mt-1 text-sm text-gray-500">
        Every pull request for the design app, as a version of a screen.
      </p>

      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <div className="text-xs uppercase tracking-wide text-red-700">
            Needs feedback
          </div>
          <div className="mt-1 text-2xl font-semibold text-red-900">
            {needsFeedback}
          </div>
          <div className="text-xs text-red-700">unresolved comments</div>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <div className="text-xs uppercase tracking-wide text-amber-700">
            No feedback yet
          </div>
          <div className="mt-1 text-2xl font-semibold text-amber-900">
            {noFeedbackYet}
          </div>
          <div className="text-xs text-amber-700">no comments at all</div>
        </div>
        <div className="rounded-lg border border-amber-200 bg-white p-4">
          <div className="text-xs uppercase tracking-wide text-gray-600">
            Picked
          </div>
          <div className="mt-1 text-2xl font-semibold text-gray-900">
            {pickedCount}
          </div>
          <div className="text-xs text-gray-500">for next round</div>
        </div>
        <div className="rounded-lg border border-teal-200 bg-teal-50 p-4">
          <div className="text-xs uppercase tracking-wide text-teal-700">
            Final
          </div>
          <div className="mt-1 text-2xl font-semibold text-teal-900">
            {finalCount}
          </div>
          <div className="text-xs text-teal-700">in playground</div>
        </div>
      </div>

      {items.length === 0 && (
        <p className="mt-8 text-sm text-gray-500">No open pull requests.</p>
      )}

      <div className="mt-8 grid gap-4">
        {items.map((pr) => (
          <div
            key={pr.number}
            className="rounded-lg border border-gray-200 bg-white p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-gray-500">
                  PR #{pr.number} · {pr.author}
                </div>
                <div className="mt-1 font-medium text-gray-900">
                  {pr.title}
                </div>
              </div>
              <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                {pr.state}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {pr.variations.length === 0 ? (
                <span className="text-xs text-gray-400">
                  No screen variations detected
                </span>
              ) : (
                pr.variations.map((v, i) => {
                  const key = `${pr.number}-${v.variation}`;
                  const href = pr.previewUrl
                    ? `${pr.previewUrl}/${v.previewPath}`
                    : null;
                  return (
                    <div key={i}>
                      <div className="flex flex-wrap items-center gap-2">
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700">
                              {v.screen} · Round {v.round} · {v.variation}
                            </span>
                          </a>
                        ) : (
                          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700">
                            {v.screen} · Round {v.round} · {v.variation}
                          </span>
                        )}
                        {v.comments.total > 0 ? (
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                              v.comments.unresolved > 0
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {v.comments.unresolved > 0
                              ? `${v.comments.unresolved} unresolved`
                              : `${v.comments.total} resolved`}
                          </span>
                        ) : (
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                            No feedback yet
                          </span>
                        )}
                        <button
                          onClick={() =>
                            setOpenComments(openComments === key ? null : key)
                          }
                          className="text-xs text-gray-500 hover:text-gray-900"
                        >
                          {openComments === key ? "Hide comments" : "Comments"}
                        </button>
                      </div>

                      <DecideButtons
                        pr={pr.number}
                        variation={v.variation}
                        decisions={decisions}
                        reload={loadDecisions}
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

            <div className="mt-4 flex flex-wrap items-center gap-4">
              {pr.previewUrl && (
                <a
                  href={pr.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-teal-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-teal-800"
                >
                  Open design
                </a>
              )}
              <a
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-teal-700 underline"
              >
                View pull request on GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
