"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CURRENCIES, AVAILABILITY_OPTIONS, AVATAR_COLORS, UNIT_OPTIONS } from "@/lib/utils";
import type { Service, SocialLinks } from "@/lib/supabase";

const EMPTY_SERVICE: Service = { name: "", description: "", price: "", unit: "per hour" };

export default function CreatePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form state
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0]);
  const [currency, setCurrency] = useState("USD");
  const [availability, setAvailability] = useState("Available");
  const [services, setServices] = useState<Service[]>([{ ...EMPTY_SERVICE }]);
  const [contactEmail, setContactEmail] = useState("");
  const [contactUrl, setContactUrl] = useState("");
  const [socials, setSocials] = useState<SocialLinks>({});

  const addService = () => setServices([...services, { ...EMPTY_SERVICE }]);
  const removeService = (i: number) => setServices(services.filter((_, idx) => idx !== i));
  const updateService = (i: number, field: keyof Service, value: string) => {
    const updated = [...services];
    updated[i] = { ...updated[i], [field]: value };
    setServices(updated);
  };

  const handleSubmit = async () => {
    if (!name.trim() || !title.trim()) {
      setError("Name and title are required");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          title,
          tagline,
          avatar_color: avatarColor,
          currency,
          availability,
          services: services.filter((s) => s.name.trim()),
          contact_email: contactEmail,
          contact_url: contactUrl,
          social_links: socials,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      // Save edit token to localStorage
      localStorage.setItem(`ratecard_token_${data.slug}`, data.edit_token);
      router.push(`/created?slug=${data.slug}&token=${data.edit_token}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm transition-colors";
  const labelClass = "block text-sm font-medium text-slate-300 mb-1.5";

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm font-bold">R</div>
            <span className="text-lg font-bold">RateCard</span>
          </a>
          <div className="text-sm text-slate-400">Free · No account needed</div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-black mb-2">Create your rate card</h1>
          <p className="text-slate-400">Fill in the details below. You'll get a shareable link in 2 minutes.</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  step >= s ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-500"
                }`}
              >
                {s}
              </div>
              {s < 3 && <div className={`h-0.5 w-12 transition-colors ${step > s ? "bg-indigo-600" : "bg-slate-800"}`} />}
            </div>
          ))}
          <span className="ml-2 text-sm text-slate-400">
            {step === 1 ? "Your profile" : step === 2 ? "Your services" : "Contact & links"}
          </span>
        </div>

        {/* Step 1: Profile */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="font-bold text-lg mb-5">About you</h2>

              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black text-white"
                  style={{ backgroundColor: avatarColor }}
                >
                  {name ? name[0].toUpperCase() : "?"}
                </div>
                <div>
                  <div className="text-sm text-slate-400 mb-2">Avatar color</div>
                  <div className="flex gap-2">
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

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Your name *</label>
                  <input
                    className={inputClass}
                    placeholder="Alex Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Your title *</label>
                  <input
                    className={inputClass}
                    placeholder="Full-Stack Developer"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className={labelClass}>Tagline <span className="text-slate-500">(optional)</span></label>
                <input
                  className={inputClass}
                  placeholder="I build clean, fast web apps for ambitious startups."
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="font-bold text-lg mb-5">Status & currency</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Availability</label>
                  <select
                    className={inputClass}
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                  >
                    {AVAILABILITY_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Currency</label>
                  <select
                    className={inputClass}
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c.code} value={c.code}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={() => { if (!name.trim() || !title.trim()) { setError("Name and title are required"); return; } setError(""); setStep(2); }}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Next: Add your services →
            </button>
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          </div>
        )}

        {/* Step 2: Services */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="font-bold text-lg mb-1">Your services & rates</h2>
              <p className="text-slate-400 text-sm mb-5">Add the services you offer and what you charge.</p>

              <div className="space-y-4">
                {services.map((service, i) => (
                  <div key={i} className="bg-slate-800 border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-medium text-slate-300">Service {i + 1}</div>
                      {services.length > 1 && (
                        <button
                          onClick={() => removeService(i)}
                          className="text-slate-500 hover:text-red-400 text-sm transition-colors"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 mb-3">
                      <input
                        className={inputClass}
                        placeholder="Service name (e.g. Web Development)"
                        value={service.name}
                        onChange={(e) => updateService(i, "name", e.target.value)}
                      />
                      <div className="flex gap-2">
                        <input
                          className={inputClass}
                          placeholder="150"
                          value={service.price}
                          onChange={(e) => updateService(i, "price", e.target.value)}
                        />
                        <select
                          className={`${inputClass} flex-shrink-0 w-auto`}
                          value={service.unit}
                          onChange={(e) => updateService(i, "unit", e.target.value)}
                        >
                          {UNIT_OPTIONS.map((u) => (
                            <option key={u} value={u}>{u}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <input
                      className={inputClass}
                      placeholder="Brief description (optional)"
                      value={service.description}
                      onChange={(e) => updateService(i, "description", e.target.value)}
                    />
                  </div>
                ))}
              </div>

              {services.length < 10 && (
                <button
                  onClick={addService}
                  className="mt-4 w-full border border-dashed border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-300 py-3 rounded-xl text-sm transition-colors"
                >
                  + Add another service
                </button>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-semibold transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={() => { setError(""); setStep(3); }}
                className="flex-2 flex-grow bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold transition-colors"
              >
                Next: Contact info →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Contact */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="font-bold text-lg mb-1">Contact & social links</h2>
              <p className="text-slate-400 text-sm mb-5">How should clients reach you?</p>

              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Email address</label>
                  <input
                    className={inputClass}
                    placeholder="alex@example.com"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Website / portfolio URL</label>
                  <input
                    className={inputClass}
                    placeholder="https://alexrivera.dev"
                    value={contactUrl}
                    onChange={(e) => setContactUrl(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h2 className="font-bold text-lg mb-5">Social profiles <span className="text-slate-500 text-sm font-normal">(optional)</span></h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {(["twitter", "linkedin", "github", "dribbble"] as const).map((platform) => (
                  <div key={platform}>
                    <label className={labelClass}>{platform.charAt(0).toUpperCase() + platform.slice(1)}</label>
                    <input
                      className={inputClass}
                      placeholder={platform === "github" ? "username" : platform === "twitter" ? "@handle" : "username or URL"}
                      value={socials[platform] || ""}
                      onChange={(e) => setSocials({ ...socials, [platform]: e.target.value })}
                    />
                  </div>
                ))}
              </div>
            </div>

            {error && <p className="text-red-400 text-sm text-center bg-red-950 border border-red-800 rounded-xl p-3">{error}</p>}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-semibold transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-2 flex-grow bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white py-3 rounded-xl font-bold transition-colors"
              >
                {loading ? "Creating your card..." : "Create my rate card →"}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
