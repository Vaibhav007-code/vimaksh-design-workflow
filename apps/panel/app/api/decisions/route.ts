import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const pr = req.nextUrl.searchParams.get("pr");
  let query = supabase.from("decisions").select("*");
  if (pr) query = query.eq("pr_number", Number(pr));

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ decisions: data });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { pr, variation, decision } = body;
  if (!pr || !variation || !decision) {
    return NextResponse.json(
      { error: "pr, variation, decision required" },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("decisions")
    .upsert(
      {
        pr_number: Number(pr),
        variation,
        decision,
      },
      { onConflict: "pr_number,variation,decision" }
    )
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ decision: data });
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const { pr, variation, decision } = body;
  if (!pr || !variation || !decision) {
    return NextResponse.json(
      { error: "pr, variation, decision required" },
      { status: 400 }
    );
  }

  const { error } = await supabase
    .from("decisions")
    .delete()
    .eq("pr_number", Number(pr))
    .eq("variation", variation)
    .eq("decision", decision);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}