import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";
import { nanoid } from "nanoid";

function generateSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 24);
  return `${base}-${nanoid(5)}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, title, tagline, avatar_color, currency, availability, services, contact_email, contact_url, social_links } = body;

    if (!name?.trim() || !title?.trim()) {
      return NextResponse.json({ error: "Name and title are required" }, { status: 400 });
    }

    const slug = generateSlug(name);
    const edit_token = nanoid(32);

    const { data, error } = await supabaseAdmin
      .from("rate_cards")
      .insert({
        slug,
        edit_token,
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
        is_pro: false,
        view_count: 0,
      })
      .select()
      .single();

    if (error) {
      console.error("Insert error:", error);
      return NextResponse.json({ error: "Failed to create rate card" }, { status: 500 });
    }

    return NextResponse.json({ slug: data.slug, edit_token: data.edit_token });
  } catch (err) {
    console.error("POST /api/cards error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
