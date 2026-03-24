"use client";

import Link from "next/link";

const EXAMPLE_CARDS = [
  {
    name: "Alex Rivera",
    title: "Full-Stack Developer",
    availability: "Limited",
    color: "#6366f1",
    services: ["Web App Development — $150/hr", "Code Review — $100/hr", "Tech Consulting — $200/hr"],
  },
  {
    name: "Mia Chen",
    title: "Brand Designer",
    availability: "Available",
    color: "#ec4899",
    services: ["Brand Identity — from $2,500", "Logo Design — from $800", "UI/UX Design — $120/hr"],
  },
  {
    name: "Jordan Kim",
    title: "Content Strategist",
    availability: "Available",
    color: "#22c55e",
    services: ["Content Strategy — $3,500/mo", "Blog Writing — $0.25/word", "SEO Audit — from $500"],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Nav */}
      <header className="border-b border-slate-800 sticky top-0 z-10 bg-slate-950/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-sm font-bold">R</div>
            <span className="text-lg font-bold">RateCard</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400 hidden sm:block">Free to create · No account needed</span>
            <Link
              href="/create"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Create yours free →
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-950 text-indigo-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-indigo-800">
          <span>✨</span>
          <span>Used by 200+ freelancers this month</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-black mb-5 leading-tight">
          Your rates, beautifully presented.
          <br />
          <span className="text-indigo-400">Share one link.</span>
        </h1>
        <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
          Stop copy-pasting rates in every proposal. Create a professional rate card in 2 minutes.
          Share the link. Close faster.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
          <Link
            href="/create"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl text-lg font-bold transition-colors"
          >
            Create your rate card — free
          </Link>
          <a
            href="/r/demo-henry"
            className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors border border-slate-700"
          >
            See an example →
          </a>
        </div>
        <p className="text-sm text-slate-500">No account. No credit card. Takes 2 minutes.</p>
      </section>

      {/* Example Cards Preview */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-4">
          {EXAMPLE_CARDS.map((card) => (
            <div key={card.name} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-600 transition-colors">
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ backgroundColor: card.color }}
                >
                  {card.name[0]}
                </div>
                <div>
                  <div className="font-bold text-white">{card.name}</div>
                  <div className="text-sm text-slate-400">{card.title}</div>
                </div>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full mb-4 ${
                  card.availability === "Available"
                    ? "bg-green-950 text-green-400 border border-green-800"
                    : "bg-yellow-950 text-yellow-400 border border-yellow-800"
                }`}
              >
                {card.availability === "Available" ? "✅" : "🟡"} {card.availability}
              </div>
              <div className="space-y-2">
                {card.services.map((s) => (
                  <div key={s} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="text-slate-500">›</span>
                    {s}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-slate-800 bg-slate-900/50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-black text-center mb-12">Ready in 3 steps</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Fill in your info",
                desc: "Add your services, rates, and availability. Takes 2 minutes. No account needed.",
                icon: "✏️",
              },
              {
                step: "2",
                title: "Get your link",
                desc: "Share ratecard.app/r/your-name with clients, in proposals, or on your website.",
                icon: "🔗",
              },
              {
                step: "3",
                title: "Update any time",
                desc: "Raise your rates? Fully booked? Edit your card whenever. Your link stays the same.",
                icon: "⚡",
              },
            ].map(({ step, title, desc, icon }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 bg-indigo-950 border border-indigo-800 rounded-xl flex items-center justify-center text-xl mx-auto mb-4">
                  {icon}
                </div>
                <div className="text-xs text-indigo-400 font-bold uppercase tracking-wider mb-1">Step {step}</div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-slate-400 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why RateCard */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-black text-center mb-4">Why freelancers love it</h2>
          <p className="text-slate-400 text-center mb-12 max-w-xl mx-auto">
            Your rates deserve better than a Google Doc with edit access.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                emoji: "💸",
                title: "Stop the awkward rate conversation",
                desc: "\"What do you charge?\" → \"Here's my link\" — no negotiating before the conversation starts.",
              },
              {
                emoji: "🎯",
                title: "Filter out bad-fit clients",
                desc: "Sharing your rates upfront means only serious clients reach out. Fewer quotes, more closes.",
              },
              {
                emoji: "🔄",
                title: "Update once, everywhere",
                desc: "Changed your rates? Edit your card. Everyone who has your link sees the latest version automatically.",
              },
              {
                emoji: "📊",
                title: "See who's looking (Pro)",
                desc: "Know how many times your rate card has been viewed. When to follow up has never been clearer.",
              },
              {
                emoji: "✅",
                title: "Shows availability status",
                desc: "\"Fully booked\" — set it and stop getting proposal requests you can't fulfill.",
              },
              {
                emoji: "🚀",
                title: "Looks more professional",
                desc: "Clients notice. A clean rate card signals you run a real business, not a side hustle.",
              },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="text-2xl mb-3">{emoji}</div>
                <h3 className="font-bold mb-1.5">{title}</h3>
                <p className="text-slate-400 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-slate-800 bg-slate-900/50 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black mb-3">Simple pricing</h2>
          <p className="text-slate-400 mb-12">Free forever for the basics. Upgrade when you need more.</p>
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Free */}
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-7 text-left">
              <div className="text-2xl font-black mb-1">Free</div>
              <div className="text-slate-400 text-sm mb-6">Forever</div>
              <ul className="space-y-2.5 mb-8 text-sm">
                {[
                  "1 rate card",
                  "Public shareable URL",
                  "Up to 10 services",
                  "Availability status",
                  "Contact/social links",
                  "RateCard branding",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-300">
                    <span className="text-green-400">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/create"
                className="block text-center bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
              >
                Get started free
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-indigo-950 border border-indigo-700 rounded-2xl p-7 text-left relative">
              <div className="absolute -top-3 right-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                MOST POPULAR
              </div>
              <div className="text-2xl font-black mb-1">Pro</div>
              <div className="text-indigo-400 text-sm mb-6">
                <span className="text-3xl font-black text-white">$9</span>/month
              </div>
              <ul className="space-y-2.5 mb-8 text-sm">
                {[
                  "Everything in Free",
                  "Remove RateCard branding",
                  "View analytics (who's looking)",
                  "Inquiry form (clients contact you)",
                  "Multiple rate cards",
                  "Priority support",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-indigo-200">
                    <span className="text-indigo-400">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/create?plan=pro"
                className="block text-center bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-xl font-semibold transition-colors"
              >
                Start 7-day free trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-4">Your rates deserve a proper home.</h2>
          <p className="text-slate-400 mb-8">Takes 2 minutes. Free forever.</p>
          <Link
            href="/create"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-xl text-lg font-bold transition-colors"
          >
            Create your rate card →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">R</div>
            <span>RateCard — Free freelance rate cards</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/create" className="hover:text-slate-300 transition-colors">Create yours</Link>
            <a href="mailto:hello@ratecard.app" className="hover:text-slate-300 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
