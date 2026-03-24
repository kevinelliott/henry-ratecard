"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function CreatedContent() {
  const params = useSearchParams();
  const slug = params.get("slug") || "";
  const token = params.get("token") || "";
  const publicUrl = `${typeof window !== "undefined" ? window.location.origin : "https://henry-ratecard.vercel.app"}/r/${slug}`;
  const editUrl = `${typeof window !== "undefined" ? window.location.origin : "https://henry-ratecard.vercel.app"}/edit/${token}`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-xl w-full">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-4xl font-black mb-3">Your rate card is live!</h1>
          <p className="text-slate-400">Share this link with clients, in proposals, or anywhere online.</p>
        </div>

        <div className="bg-slate-900 border border-indigo-700 rounded-2xl p-6 mb-4">
          <div className="text-sm font-medium text-indigo-400 mb-2">Your public rate card URL</div>
          <div className="flex items-center gap-3">
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm font-mono hover:text-white transition-colors truncate"
            >
              {publicUrl}
            </a>
            <button
              onClick={() => copyToClipboard(publicUrl)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-3 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Copy link
            </button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6">
          <div className="text-sm font-medium text-slate-400 mb-2">🔒 Your private edit link — save this!</div>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-slate-800 rounded-xl px-4 py-3 text-slate-400 text-xs font-mono truncate">
              {editUrl}
            </div>
            <button
              onClick={() => copyToClipboard(editUrl)}
              className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-3 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Copy
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            ⚠️ Bookmark this link or save it somewhere. You need it to edit your rate card later.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mb-6">
          <a
            href={publicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 hover:border-slate-500 text-white py-3 rounded-xl text-sm font-semibold transition-colors"
          >
            👁️ Preview
          </a>
          <a
            href={editUrl}
            className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 hover:border-slate-500 text-white py-3 rounded-xl text-sm font-semibold transition-colors"
          >
            ✏️ Edit card
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=Just%20created%20my%20freelance%20rate%20card%20%F0%9F%92%B8%20Check%20it%20out%3A%20${encodeURIComponent(publicUrl)}%20(made%20with%20RateCard%20%E2%80%94%20free%20for%20freelancers)`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 hover:border-slate-500 text-white py-3 rounded-xl text-sm font-semibold transition-colors"
          >
            🐦 Share on X
          </a>
        </div>

        <div className="bg-indigo-950 border border-indigo-800 rounded-2xl p-5 text-center">
          <div className="text-sm font-bold text-indigo-300 mb-1">Want analytics and no branding?</div>
          <p className="text-xs text-indigo-400 mb-3">Upgrade to Pro ($9/mo) to see who views your card and remove RateCard branding.</p>
          <Link
            href={`/edit/${token}?upgrade=1`}
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors"
          >
            Upgrade to Pro
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CreatedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>}>
      <CreatedContent />
    </Suspense>
  );
}
