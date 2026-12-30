import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const OWNER = "Vaibhav007-code";
const REPO = "vimaksh-design-workflow";

type Variation = {
  screen: string;
  round: number;
  variation: string;
  previewPath: string;
};

type CommentCount = {
  total: number;
  unresolved: number;
};

type PanelItem = {
  number: number;
  title: string;
  author: string;
  branch: string;
  state: string;
  url: string;
  previewUrl: string | null;
  variations: (Variation & { comments: CommentCount })[];
};

function parseVariation(path: string): Omit<Variation, "previewPath"> | null {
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

async function getPreviewUrl(branch: string): Promise<string | null> {
  const token = process.env.VERCEL_TOKEN;
  if (!token) return null;
  try {
    const res = await fetch(
      `https://api.vercel.com/v7/deployments?branch=${encodeURIComponent(branch)}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const d =
      data.deployments?.find(
        (dep: any) => dep.state === "READY" || dep.readyState === "READY"
      ) ?? data.deployments?.[0];
    return d?.url ? `https://${d.url}` : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  try {
    const prs = await gh(`/repos/${OWNER}/${REPO}/pulls?state=open`, token);

    const { data: allComments } = await supabase
      .from("comments")
      .select("pr_number, variation, resolved, parent_id");

    const items: PanelItem[] = await Promise.all(
      prs.map(async (pr: any) => {
        const files = await gh(
          `/repos/${OWNER}/${REPO}/pulls/${pr.number}/files`,
          token
        );
        const variations = (files as { filename: string }[])
          .map((f) => parseVariation(f.filename))
          .filter((v): v is Omit<Variation, "previewPath"> => v !== null)
          .map((v) => {
            const previewPath = `screens/${v.screen}/round-${v.round}/${v.variation.toLowerCase()}`;
            const matching = (allComments ?? []).filter(
              (c: any) =>
                c.pr_number === pr.number && c.variation === v.variation
            );
            const total = matching.length;
            const unresolved = matching.filter(
              (c: any) => !c.resolved && c.parent_id === null
            ).length;
            return { ...v, previewPath, comments: { total, unresolved } };
          });

        const previewUrl = await getPreviewUrl(pr.head?.ref ?? "");

        return {
          number: pr.number,
          title: pr.title,
          author: pr.user?.login ?? "unknown",
          branch: pr.head?.ref ?? "",
          state: pr.state,
          url: pr.html_url,
          previewUrl,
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
