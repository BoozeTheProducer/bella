"use client";

import { useState, useCallback, type ReactNode } from "react";

interface CameraFeedProps {
  src: string;
  label: string;
  overlay: ReactNode;
}

export function CameraFeed({ src, label, overlay }: CameraFeedProps) {
  const [failed, setFailed] = useState(false);

  const handleError = useCallback(() => setFailed(true), []);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-card">
      <div className="absolute inset-0">
        {!failed ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            onError={handleError}
            className="h-full w-full object-cover"
          >
            <source src={src} type="video/mp4" />
          </video>
        ) : (
          <div className="absolute inset-0 bg-surface">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,59,48,0.04)_0%,_transparent_70%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="px-4 text-center text-[10px] tracking-[0.15em] text-muted/40 uppercase">
                Security Camera Footage
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-black/20" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(0,0,0,0.5)_100%)]" />
      <div className="film-grain absolute inset-0" />

      <div className="pointer-events-none absolute top-4 left-4 z-10 font-mono text-[9px] leading-[1.7] tracking-wider sm:text-[10px]">
        <p className="text-white/30">{label}</p>
        {overlay}
      </div>

      <p className="pointer-events-none absolute right-4 bottom-4 z-10 text-[9px] tracking-[0.15em] text-white/20 uppercase">
        Security Camera Footage
      </p>
    </div>
  );
}
