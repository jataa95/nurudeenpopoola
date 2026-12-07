"use client";

import { useEffect, useRef } from "react";

/** Muted looping video that only plays while on screen (and on hover when `hover` is set). */
export function LoopVideo({ src, poster, className = "", hover = false, label }: { src: string; poster: string; className?: string; hover?: boolean; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || hover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [hover]);

  const play = () => hover && ref.current?.play().catch(() => {});
  const stop = () => {
    if (!hover || !ref.current) return;
    ref.current.pause();
  };

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
    />
  );
}
