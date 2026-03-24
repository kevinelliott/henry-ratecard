import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const { data, error } = await supabaseAdmin
    .from("rate_cards")
    .select("*")
    .eq("edit_token", token)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(data);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    const body = await req.json();

    const { name, title, tagline, avatar_color, currency, availability, services, contact_email, contact_url, social_links } = body;

    if (!name?.trim() || !title?.trim()) {
      return NextResponse.json({ error: "Name and title are required" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from("rate_cards")
      .update({
        name: name.trim(),
        title: title.trim(),
        tagline: tagline?.trim() || "",
        avatar_color: avatar_color || "#6366f1",
        currency: currency || "USD",
        availability: availability || "Available",
        services: services || [],
        contact_email: contact_email?.trim() || "",
        contact_url: contact_url?.trim() || "",
        social_links: social_links || {},
        updated_at: new Date().toISOString(),
      })
      .eq("edit_token", token)
      .select()
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "Not found or update failed" }, { status: 404 });
    }

    return NextResponse.json({ slug: data.slug });
  } catch (err) {
    console.error("PUT /api/cards/[token] error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
