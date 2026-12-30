import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const OWNER = "Vaibhav007-code";
const REPO = "vimaksh-design-workflow";

async function gh(path: string, token?: string) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} on ${path}`);
  return res.json();
}

function parseVariation(path: string) {
  const m = path.match(/screens\/([^/]+)\/round-(\d+)\/([^/]+)\/page\.tsx?$/);
  if (!m) return null;
  return {
    screen: m[1],
    round: Number(m[2]),
    variation: m[3].toUpperCase(),
  };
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
  const { data, error } = await supabase
    .from("decisions")
    .select("pr_number, variation, decision")
    .eq("decision", "final");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const finals = await Promise.all(
    (data ?? []).map(async (f: any) => {
      let branch: string | null = null;
      let previewPath: string | null = null;
      try {
        const pr = await gh(`/repos/${OWNER}/${REPO}/pulls/${f.pr_number}`, token);
        branch = pr.head?.ref ?? null;

        const files = await gh(
          `/repos/${OWNER}/${REPO}/pulls/${f.pr_number}/files`,
          token
        );
        for (const file of files as { filename: string }[]) {
          const parsed = parseVariation(file.filename);
          if (parsed && parsed.variation === f.variation) {
            previewPath = `screens/${parsed.screen}/round-${parsed.round}/${parsed.variation.toLowerCase()}`;
            break;
          }
        }
      } catch {
        // leave branch / previewPath null
      }

      const previewUrl = branch ? await getPreviewUrl(branch) : null;
      return { ...f, previewUrl, previewPath };
    })
  );

  return NextResponse.json({ finals });
}
