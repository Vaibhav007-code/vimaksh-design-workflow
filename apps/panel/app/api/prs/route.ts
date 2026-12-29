import { NextResponse } from "next/server";

const OWNER = "Vaibhav007-code";
const REPO = "vimaksh-design-workflow";

type Variation = {
  screen: string;
  round: number;
  variation: string;
};

type PanelItem = {
  number: number;
  title: string;
  author: string;
  branch: string;
  state: string;
  url: string;
  variations: Variation[];
};

function parseVariation(path: string): Variation | null {
  const m = path.match(
    /screens\/([^/]+)\/round-(\d+)\/([^/]+)\/page\.tsx?$/
  );
  if (!m) return null;
  return {
    screen: m[1],
    round: Number(m[2]),
    variation: m[3].toUpperCase(),
  };
}

async function gh(path: string, token?: string) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`GitHub ${res.status} on ${path}: ${await res.text()}`);
  }
  return res.json();
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  try {
    const prs = await gh(`/repos/${OWNER}/${REPO}/pulls?state=open`, token);

    const items: PanelItem[] = await Promise.all(
      prs.map(async (pr: any) => {
        const files = await gh(
          `/repos/${OWNER}/${REPO}/pulls/${pr.number}/files`,
          token
        );
        const variations = (files as { filename: string }[])
          .map((f) => parseVariation(f.filename))
          .filter((v): v is Variation => v !== null);

        return {
          number: pr.number,
          title: pr.title,
          author: pr.user?.login ?? "unknown",
          branch: pr.head?.ref ?? "",
          state: pr.state,
          url: pr.html_url,
          variations,
        };
      })
    );

    return NextResponse.json({ items });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message ?? "unknown error" },
      { status: 500 }
    );
  }
}
