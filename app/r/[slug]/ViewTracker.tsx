"use client";

import { useEffect } from "react";

export default function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    // Track the view (fire and forget)
    fetch(`/api/view/${slug}`, { method: "POST" }).catch(() => {});
  }, [slug]);
  return null;
}
