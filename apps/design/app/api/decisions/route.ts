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
  if (pr === undefined || pr === null || !variation || !decision) {
    return NextResponse.json(
      { error: "pr, variation, decision required" },
      { status: 400 }
    );
  }

  // Marking final: only one final per screen, and clear all picked (the screen has moved to final)
  if (decision === "final") {
    await supabase.from("decisions").delete().eq("decision", "final");
    await supabase.from("decisions").delete().eq("decision", "picked");
  }

  // Picking: only one picked per round
  if (decision === "picked") {
    const round = variation.match(/^V(\d+)/)?.[1];
    if (round) {
      const { data: sameRound } = await supabase
        .from("decisions")
        .select("id, variation")
        .eq("decision", "picked");
      const ids = (sameRound ?? [])
        .filter((d: any) => String(d.variation).startsWith(`V${round}`))
        .map((d: any) => d.id);
      if (ids.length > 0) {
        await supabase.from("decisions").delete().in("id", ids);
      }
    }
  }

  const { data, error } = await supabase
    .from("decisions")
    .upsert(
      { pr_number: Number(pr), variation, decision },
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
  if (pr === undefined || pr === null || !variation || !decision) {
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
