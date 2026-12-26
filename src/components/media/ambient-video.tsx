"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface AmbientVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
  badge?: string;
}

/** A silent clip that plays by itself while it is on the screen. */
export function AmbientVideo({ src, poster, alt, className, badge }: AmbientVideoProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = React.useState(true);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIsPlaying(false);
  }, []);

  // Off screen the clip rests, so a page with many of them stays light on a phone.
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || !isPlaying) return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.at(-1)?.isIntersecting) return video.pause();
      video.play().catch((error: DOMException) => {
        // Low Power Mode and similar settings refuse: offer the play button instead.
        if (error.name === "NotAllowedError") setIsPlaying(false);
      });
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [isPlaying]);

  const togglePlayback = () => {
    // Started from the tap itself, which phones always allow.
    if (!isPlaying) videoRef.current?.play().catch(() => {});
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-stone-deep/80 bg-stone",
        className
      )}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={alt}
        loop
        muted
        playsInline
        preload="none"
        className="h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
      />
      {badge ? (
        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ink/65 px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-white uppercase backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-light" aria-hidden="true" />
          {badge}
        </span>
      ) : null}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause background motion" : "Play background motion"}
        className="absolute right-3.5 bottom-3.5 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-ink/65 text-white backdrop-blur-md transition-colors hover:bg-ink/85"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-0.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
