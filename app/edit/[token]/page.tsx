"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { CURRENCIES, AVAILABILITY_OPTIONS, AVATAR_COLORS, UNIT_OPTIONS } from "@/lib/utils";
import type { RateCard, Service, SocialLinks } from "@/lib/supabase";
import Link from "next/link";

export default function EditPage() {
  const { token } = useParams<{ token: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const upgraded = searchParams.get("upgraded") === "1";

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [card, setCard] = useState<RateCard | null>(null);

  // Form fields
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0]);
  const [currency, setCurrency] = useState("USD");
  const [availability, setAvailability] = useState("Available");
  const [services, setServices] = useState<Service[]>([{ name: "", description: "", price: "", unit: "per hour" }]);
  const [contactEmail, setContactEmail] = useState("");
  const [contactUrl, setContactUrl] = useState("");
  const [socials, setSocials] = useState<SocialLinks>({});

  useEffect(() => {
    fetch(`/api/cards/${token}`)
      .then((r) => r.json())
      .then((data: RateCard) => {
        if (data.id) {
          setCard(data);
          setName(data.name);
          setTitle(data.title);
          setTagline(data.tagline || "");
          setAvatarColor(data.avatar_color || AVATAR_COLORS[0]);
          setCurrency(data.currency || "USD");
          setAvailability(data.availability || "Available");
          setServices(data.services?.length ? data.services : [{ name: "", description: "", price: "", unit: "per hour" }]);
          setContactEmail(data.contact_email || "");
          setContactUrl(data.contact_url || "");
          setSocials(data.social_links || {});
        } else {
          setError("Card not found. Check your edit link.");
        }
      })
      .catch(() => setError("Failed to load your rate card."))
      .finally(() => setLoading(false));
  }, [token]);

  const addService = () => setServices([...services, { name: "", description: "", price: "", unit: "per hour" }]);
  const removeService = (i: number) => setServices(services.filter((_, idx) => idx !== i));
  const updateService = (i: number, field: keyof Service, value: string) => {
    const updated = [...services];
    updated[i] = { ...updated[i], [field]: value };
    setServices(updated);
  };

  const handleSave = async () => {
    if (!name.trim() || !title.trim()) { setError("Name and title are required"); return; }
    setSaving(true); setError(""); setSaved(false);
    try {
      const res = await fetch(`/api/cards/${token}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, title, tagline, avatar_color: avatarColor, currency, availability,
          services: services.filter((s) => s.name.trim()),
          contact_email: contactEmail, contact_url: contactUrl, social_links: socials,
        }),
      });
      if (!res.ok) throw new Error("Save failed");
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      setError("Failed to save. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass = "w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm transition-colors";
  const labelClass = "block text-sm font-medium text-slate-300 mb-1.5";

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        Loading your rate card...
      </div>
    );
  }

  if (error && !card) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="text-4xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-white mb-2">Card not found</h1>
          <p className="text-slate-400 mb-6">{error}</p>
          <Link href="/create" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-semibold">
            Create a new card
          </Link>
        </div>
      </div>
    );
  }

  const publicUrl = `/r/${card?.slug}`;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 sticky top-0 z-10 bg-slate-950/90 backdrop-blur">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-xs font-bold">R</div>
            <span className="font-bold">RateCard</span>
          </a>
          <div className="flex items-center gap-3">
            <a href={publicUrl} target="_blank" rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-white transition-colors">
              View →
            </a>
            <button
              onClick={handleSave}
              disabled={saving}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                saved
                  ? "bg-green-600 text-white"
                  : "bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white"
              }`}
            >
              {saving ? "Saving..." : saved ? "✓ Saved!" : "Save changes"}
            </button>
          </div>
        </div>
      </header>

      {upgraded && (
        <div className="bg-indigo-900 border-b border-indigo-700 text-center py-3 text-sm text-indigo-200 font-medium">
          🎉 Welcome to Pro! Your rate card has been upgraded.
        </div>
      )}

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        {/* Profile section */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="font-bold text-lg mb-5">Your profile</h2>
          <div className="flex items-center gap-4 mb-5">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-black text-white"
              style={{ backgroundColor: avatarColor }}
            >
              {name ? name[0].toUpperCase() : "?"}
            </div>
            <div>
              <div className="text-sm text-slate-400 mb-2">Avatar color</div>
              <div className="flex gap-2 flex-wrap">
                {AVATAR_COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setAvatarColor(c)}
                    className={`w-6 h-6 rounded-full transition-all ${avatarColor === c ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900" : ""}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className={labelClass}>Your name *</label>
              <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Your title *</label>
              <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Tagline</label>
            <input className={inputClass} value={tagline} onChange={(e) => setTagline(e.target.value)} />
          </div>
        </div>

        {/* Status */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="font-bold text-lg mb-5">Status & currency</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Availability</label>
              <select className={inputClass} value={availability} onChange={(e) => setAvailability(e.target.value)}>
                {AVAILABILITY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Currency</label>
              <select className={inputClass} value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="font-bold text-lg mb-1">Services & rates</h2>
          <p className="text-slate-400 text-sm mb-5">What you offer and what you charge.</p>
          <div className="space-y-4">
            {services.map((service, i) => (
              <div key={i} className="bg-slate-800 border border-slate-700 rounded-xl p-4">
                <div className="flex justify-between mb-3">
                  <div className="text-sm font-medium text-slate-300">Service {i + 1}</div>
                  {services.length > 1 && (
                    <button onClick={() => removeService(i)} className="text-slate-500 hover:text-red-400 text-sm transition-colors">
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid sm:grid-cols-2 gap-3 mb-3">
                  <input className={inputClass} placeholder="Service name" value={service.name} onChange={(e) => updateService(i, "name", e.target.value)} />
                  <div className="flex gap-2">
                    <input className={inputClass} placeholder="150" value={service.price} onChange={(e) => updateService(i, "price", e.target.value)} />
                    <select className={`${inputClass} w-auto flex-shrink-0`} value={service.unit} onChange={(e) => updateService(i, "unit", e.target.value)}>
                      {UNIT_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                </div>
                <input className={inputClass} placeholder="Description (optional)" value={service.description} onChange={(e) => updateService(i, "description", e.target.value)} />
              </div>
            ))}
          </div>
          {services.length < 10 && (
            <button onClick={addService} className="mt-4 w-full border border-dashed border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-300 py-3 rounded-xl text-sm transition-colors">
              + Add another service
            </button>
          )}
        </div>

        {/* Contact */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="font-bold text-lg mb-5">Contact & social</h2>
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Email address</label>
              <input className={inputClass} type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Website / portfolio URL</label>
              <input className={inputClass} value={contactUrl} onChange={(e) => setContactUrl(e.target.value)} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {(["twitter", "linkedin", "github", "dribbble"] as const).map((platform) => (
                <div key={platform}>
                  <label className={labelClass}>{platform.charAt(0).toUpperCase() + platform.slice(1)}</label>
                  <input className={inputClass} value={socials[platform] || ""} onChange={(e) => setSocials({ ...socials, [platform]: e.target.value })} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pro upgrade */}
        {card && !card.is_pro && (
          <div className="bg-indigo-950 border border-indigo-800 rounded-2xl p-6 text-center">
            <div className="text-lg font-bold text-white mb-1">Upgrade to Pro</div>
            <p className="text-indigo-300 text-sm mb-4">Remove RateCard branding, see who views your card, add inquiry form. $9/month.</p>
            <button
              onClick={async () => {
                const res = await fetch("/api/checkout", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ edit_token: token }),
                });
                const data = await res.json();
                if (data.url) window.location.href = data.url;
                else if (res.status === 503) alert("Stripe not configured yet. Coming soon!");
              }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold transition-colors"
            >
              Upgrade to Pro — $9/mo
            </button>
          </div>
        )}

        {/* Analytics */}
        {card && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h2 className="font-bold text-lg mb-4">Your rate card</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-800 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-white">{card.view_count || 0}</div>
                <div className="text-slate-400 text-xs mt-1">Total views</div>
              </div>
              <div className="bg-slate-800 rounded-xl p-4 text-center">
                <div className="text-2xl font-black text-white">{(card.services || []).length}</div>
                <div className="text-slate-400 text-xs mt-1">Services listed</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-slate-800 rounded-xl px-4 py-3">
              <span className="text-slate-400 text-sm flex-1 truncate">
                {typeof window !== "undefined" ? window.location.origin : "https://henry-ratecard.vercel.app"}/r/{card.slug}
              </span>
              <button
                onClick={() => navigator.clipboard.writeText(`${window.location.origin}/r/${card.slug}`)}
                className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold whitespace-nowrap"
              >
                Copy link
              </button>
            </div>
          </div>
        )}

        {error && <p className="text-red-400 text-sm text-center bg-red-950 border border-red-800 rounded-xl p-3">{error}</p>}

        <div className="pb-8">
          <button
            onClick={handleSave}
            disabled={saving}
            className={`w-full py-4 rounded-xl text-lg font-bold transition-colors ${
              saved ? "bg-green-600 text-white" : "bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white"
            }`}
          >
            {saving ? "Saving..." : saved ? "✓ Saved!" : "Save changes"}
          </button>
        </div>
      </main>
    </div>
  );
}
