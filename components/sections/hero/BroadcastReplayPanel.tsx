"use client";

import { OfficialFootagePlayer } from "@/components/ui/OfficialFootagePlayer";

interface BroadcastReplayPanelProps {
  sourceUrls: readonly string[];
  title: string;
  camera: string;
  timestamp: string;
  side: "left" | "right";
}

export function BroadcastReplayPanel({
  sourceUrls,
  title,
  camera,
  timestamp,
  side,
}: BroadcastReplayPanelProps) {
  return (
    <div
      className={`broadcast-evidence-panel broadcast-evidence-panel--${side}`}
    >
      <OfficialFootagePlayer sourceUrls={sourceUrls} title={title} />

      <div className="broadcast-evidence-overlay" />
      <div className="film-grain pointer-events-none absolute inset-0 z-[1]" />

      <div className="broadcast-replay-hud">
        <p className="text-white/50">{camera}</p>
        <p className="text-white/30">{timestamp}</p>
        <p className="font-semibold tracking-[0.28em] text-[var(--broadcast-accent,#c9a44d)] uppercase">
          MOTION DETECTED
        </p>
      </div>
    </div>
  );
}
