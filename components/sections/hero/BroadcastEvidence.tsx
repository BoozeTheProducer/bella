"use client";

import { FIGHT_CARD_FOOTAGE } from "@/lib/constants";
import { BroadcastReplayPanel } from "./BroadcastReplayPanel";

const CAMERA_01_SOURCES = FIGHT_CARD_FOOTAGE.abcBear.sourceUrls;
const CAMERA_02_SOURCES = FIGHT_CARD_FOOTAGE.abc7Bella.sourceUrls;

export function BroadcastEvidence() {
  const { abcBear, abc7Bella } = FIGHT_CARD_FOOTAGE;

  return (
    <div className="broadcast-evidence">
      <div id="standoff-evidence" className="broadcast-evidence__grid">
        <BroadcastReplayPanel
          sourceUrls={CAMERA_01_SOURCES}
          title={`${abcBear.network} — ${abcBear.headline}`}
          camera="CAMERA 01"
          timestamp="07/04/2026 04:23:17 AM"
          side="left"
        />
        <BroadcastReplayPanel
          sourceUrls={CAMERA_02_SOURCES}
          title={`${abc7Bella.network} — ${abc7Bella.headline}`}
          camera="CAMERA 02"
          timestamp="07/04/2026 04:23:19 AM"
          side="right"
        />
      </div>
    </div>
  );
}
