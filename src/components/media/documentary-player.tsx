"use client";

import * as React from "react";
import { EyeOff, Play, Volume2 } from "lucide-react";
import type { VideoAsset } from "@/types";
import { cn } from "@/lib/utils";

interface DocumentaryPlayerProps {
  video: VideoAsset;
  className?: string;
}

export function DocumentaryPlayer({ video, className }: DocumentaryPlayerProps) {
  const [activated, setActivated] = React.useState(false);
  const fullVideoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (activated && fullVideoRef.current) {
      const playPromise = fullVideoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Browser may require direct interaction on native controls if blocked
        });
      }
    }
  }, [activated]);

  return (
    <div className={cn("grid gap-3", className)}>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-stone-deep bg-ink shadow-soft">
        {!activated ? (
          <>
            {video.loopSrc ? (
              <video
                src={video.loopSrc}
                poster={video.poster}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
                className="h-full w-full object-cover opacity-90 transition-transform duration-700"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={video.poster}
                alt={video.title}
                className="h-full w-full object-cover opacity-90"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/10"
            />

            <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ink/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                <Volume2 className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                Field Documentary · {video.duration}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-7">
              <div className="max-w-xl text-white">
                <p className="font-serif text-xl leading-snug sm:text-2xl">{video.title}</p>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {video.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivated(true)}
                aria-label={`Play field documentary: ${video.title} (${video.duration})`}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-canvas px-5 py-3 text-sm font-semibold text-ink shadow-lg transition-transform hover:scale-[1.02] hover:bg-gold-tint"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold text-white">
                  <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" aria-hidden="true" />
                </span>
                Watch Film ({video.duration})
              </button>
            </div>
          </>
        ) : (
          <video
            ref={fullVideoRef}
            src={video.fullSrc}
            poster={video.poster}
            controls
            playsInline
            aria-label={video.title}
            className="h-full w-full bg-ink object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>
        )}
      </div>

      {video.privacyNote ? (
        <p className="flex items-start gap-2 rounded-xl border border-stone-deep/80 bg-alabaster px-3.5 py-2.5 text-xs leading-relaxed text-muted">
          <EyeOff className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-ink-soft">Beneficiary Dignity & Privacy:</strong>{" "}
            {video.privacyNote}
          </span>
        </p>
      ) : null}
    </div>
  );
}
