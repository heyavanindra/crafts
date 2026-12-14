"use client";

import { useEffect, useRef, useState } from "react";

export type LoopVideoSources = {
  webm?: string;
  mp4: string;
  poster: string;
};

type LoopVideoProps = LoopVideoSources & {
  className?: string;
};

export function LoopVideo({ webm, mp4, poster, className }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Play only while visible in the viewport, pause offscreen to save battery
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  if (reduced) {
    return (
      // biome-ignore lint/performance/noImgElement: static poster fallback for prefers-reduced-motion
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className={className}
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
