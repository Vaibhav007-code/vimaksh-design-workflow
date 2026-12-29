import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const pr = req.nextUrl.searchParams.get("pr");
  const variation = req.nextUrl.searchParams.get("variation");
  if (!pr || !variation) {
    return NextResponse.json({ error: "pr and variation required" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("pr_number", Number(pr))
    .eq("variation", variation)
    .order("created_at", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const top = data.filter((c) => c.parent_id === null);
  const threads = top.map((c) => ({
    ...c,
    replies: data.filter((r) => r.parent_id === c.id),
  }));

  return NextResponse.json({ threads });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { pr, variation, body: text, parentId } = body;
  if (!pr || !variation || !text?.trim()) {
    return NextResponse.json({ error: "pr, variation, body required" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("comments")
    .insert({
      pr_number: Number(pr),
      variation,
      body: text.trim(),
      parent_id: parentId ?? null,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ comment: data });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const { id, resolved } = body;
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  const { data, error } = await supabase
    .from("comments")
    .update({ resolved: Boolean(resolved) })
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ comment: data });
}