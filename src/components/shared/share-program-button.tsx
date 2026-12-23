"use client";

import * as React from "react";
import { Check, Share2 } from "lucide-react";

export function ShareProgramButton({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/projects/${slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${title} — Habesha Impact Fund`, url });
        return;
      } catch {
        // User dismissed share sheet or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button type="button" onClick={handleShare} className="btn-secondary !min-h-10 !px-4 !text-xs">
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
          Link Copied
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
          Share Program
        </>
      )}
    </button>
  );
}
