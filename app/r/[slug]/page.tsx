import { supabaseAdmin } from "@/lib/supabase-server";
import { notFound } from "next/navigation";
import { AVAILABILITY_OPTIONS } from "@/lib/utils";
import type { RateCard } from "@/lib/supabase";
import Link from "next/link";
import ViewTracker from "./ViewTracker";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data } = await supabaseAdmin.from("rate_cards").select("name,title,tagline").eq("slug", slug).single();
  if (!data) return { title: "Rate Card Not Found" };
  return {
    title: `${data.name} — ${data.title} | Rate Card`,
    description: data.tagline || `View ${data.name}'s freelance rate card.`,
  };
}

export default async function PublicCardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const { data: card, error } = await supabaseAdmin
    .from("rate_cards")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !card) notFound();

  const rc = card as RateCard;
  const availOption = AVAILABILITY_OPTIONS.find((o) => o.value === rc.availability) || AVAILABILITY_OPTIONS[0];

  const currencySymbols: Record<string, string> = {
    USD: "$", EUR: "€", GBP: "£", CAD: "CA$", AUD: "A$",
  };
  const symbol = currencySymbols[rc.currency] || rc.currency + " ";

  const socialIcons: Record<string, string> = {
    twitter: "🐦",
    linkedin: "💼",
    github: "💻",
    dribbble: "🎨",
    website: "🌐",
  };

  const socialBaseUrls: Record<string, string> = {
    twitter: "https://twitter.com/",
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
    dribbble: "https://dribbble.com/",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ViewTracker slug={slug} />

      {/* Card */}
      <main className="max-w-2xl mx-auto px-5 py-12">
        {/* Header */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-7 mb-5">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-black text-white flex-shrink-0"
                style={{ backgroundColor: rc.avatar_color }}
              >
                {rc.name[0].toUpperCase()}
              </div>
              <div>
                <h1 className="text-xl font-black text-white">{rc.name}</h1>
                <p className="text-slate-400">{rc.title}</p>
              </div>
            </div>
            <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border flex-shrink-0 ${availOption.bg} ${availOption.color}`}>
              {availOption.label}
            </div>
          </div>

          {rc.tagline && (
            <p className="text-slate-300 text-sm leading-relaxed border-t border-slate-800 pt-4 mt-2">
              {rc.tagline}
            </p>
          )}
        </div>

        {/* Services */}
        {rc.services && rc.services.length > 0 && (
          <div className="mb-5">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider px-1 mb-3">Services & Rates</h2>
            <div className="space-y-3">
              {rc.services.map((service, i) => (
                <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="font-semibold text-white">{service.name}</div>
                      {service.description && (
                        <div className="text-slate-400 text-sm mt-0.5">{service.description}</div>
                      )}
                    </div>
                    {service.price && (
                      <div className="text-right flex-shrink-0">
                        <div className="font-black text-white text-lg">{symbol}{service.price}</div>
                        <div className="text-slate-500 text-xs">{service.unit}</div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact */}
        {(rc.contact_email || rc.contact_url || Object.keys(rc.social_links || {}).length > 0) && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-5">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Get in touch</h2>
            <div className="space-y-3">
              {rc.contact_email && (
                <a
                  href={`mailto:${rc.contact_email}`}
                  className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  <span className="text-lg">📧</span>
                  <span>{rc.contact_email}</span>
                </a>
              )}
              {rc.contact_url && (
                <a
                  href={rc.contact_url.startsWith("http") ? rc.contact_url : `https://${rc.contact_url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors text-sm"
                >
                  <span className="text-lg">🌐</span>
                  <span>{rc.contact_url.replace(/^https?:\/\//, "")}</span>
                </a>
              )}
              {rc.social_links && Object.entries(rc.social_links).map(([platform, handle]) => {
                if (!handle) return null;
                const icon = socialIcons[platform] || "🔗";
                const baseUrl = socialBaseUrls[platform];
                const url = baseUrl
                  ? `${baseUrl}${handle.replace(/^@/, "")}`
                  : handle.startsWith("http") ? handle : `https://${handle}`;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors text-sm"
                  >
                    <span className="text-lg">{icon}</span>
                    <span>{platform.charAt(0).toUpperCase() + platform.slice(1)}: {handle}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* CTA to create */}
        {!rc.is_pro && (
          <div className="text-center py-6 border-t border-slate-800 mt-4">
            <p className="text-slate-500 text-xs mb-2">
              Create your own free rate card in 2 minutes
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors border border-slate-700"
            >
              <div className="w-4 h-4 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">R</div>
              Made with RateCard — free
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
