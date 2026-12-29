"use client";

import { useEffect, useState } from "react";

type Variation = {
  screen: string;
  round: number;
  variation: string;
  previewPath: string;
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

export default function PanelPage() {
  const [items, setItems] = useState<PanelItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/prs")
      .then((r) => r.json())
      .then((d) => {
        if (d.error) setError(d.error);
        else setItems(d.items);
      })
      .catch((e) => setError(String(e)));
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

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Central panel</h1>
      <p className="mt-1 text-sm text-gray-500">
        Every pull request for the design app, as a version of a screen.
      </p>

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
                <div className="mt-1 font-medium">{pr.title}</div>
              </div>
              <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                {pr.state}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {pr.variations.length === 0 ? (
                <span className="text-xs text-gray-400">
                  No screen variations detected
                </span>
              ) : (
                pr.variations.map((v, i) => {
                  const href = pr.previewUrl
                    ? `${pr.previewUrl}/${v.previewPath}`
                    : null;
                  const pill = (
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700">
                      {v.screen} · Round {v.round} · {v.variation}
                    </span>
                  );
                  return href ? (
                    <a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {pill}
                    </a>
                  ) : (
                    <span key={i}>{pill}</span>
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