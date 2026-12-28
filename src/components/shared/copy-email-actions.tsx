"use client";

import * as React from "react";
import { Check, Copy, ExternalLink } from "lucide-react";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = React.useState<"idle" | "copied" | "failed">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex cursor-pointer items-center min-h-11 gap-1.5 rounded-full border border-stone-deep bg-canvas px-3 text-sm font-medium text-ink-soft transition-colors hover:border-gold hover:text-ink"
    >
      {status === "copied" ? (
        <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
      )}
      <span aria-live="polite">
        {status === "copied" ? "Copied" : status === "failed" ? "Couldn’t copy" : label}
      </span>
    </button>
  );
}

export function CopyEmailActions({
  email,
  subject,
  body,
}: {
  email: string;
  subject: string;
  body: string;
}) {
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={gmailHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center min-h-11 gap-1.5 rounded-full border border-stone-deep bg-canvas px-3 text-sm font-medium text-ink-soft transition-colors hover:border-gold hover:text-ink"
      >
        <ExternalLink className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
        Open in Gmail
      </a>
      <CopyButton text={email} label="Copy address" />
      <CopyButton text={`Subject: ${subject}\n\n${body}`} label="Copy message" />
    </div>
  );
}
