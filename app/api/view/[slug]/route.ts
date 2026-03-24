import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

// Increment view count when a rate card is viewed
export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    const { data } = await supabaseAdmin
      .from("rate_cards")
      .select("view_count")
      .eq("slug", slug)
      .single();
    if (data) {
      await supabaseAdmin
        .from("rate_cards")
        .update({ view_count: (data.view_count || 0) + 1 })
        .eq("slug", slug);
    }
  } catch {
    // Best effort - don't fail the page load for analytics
  }
  return NextResponse.json({ ok: true });
}
