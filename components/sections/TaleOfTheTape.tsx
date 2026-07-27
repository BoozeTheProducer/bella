"use client";

import { motion } from "framer-motion";
import { TALE_OF_THE_TAPE } from "@/lib/constants";
import { bebasNeue } from "@/lib/fonts";
import { BroadcastVsEmblem } from "./hero/BroadcastVsEmblem";
import { FightStatsTable } from "./hero/FightStatsTable";
import { useViewportVideo } from "./hero/useViewportVideo";

/**
 * Layer 1 — continuous full-width cinematic background.
 * Videos sit behind the plate; they are not layout columns.
 */
function BroadcastBackground({
  bearSrc,
  bellaSrc,
}: {
  bearSrc: string;
  bellaSrc: string;
}) {
  const { containerRef, videoRef, shouldLoad } = useViewportVideo(bearSrc);
  const sameSource = bearSrc === bellaSrc;

  return (
    <div ref={containerRef} className="broadcast-background" aria-hidden="true">
      {shouldLoad &&
        (sameSource ? (
          <>
            <video
              ref={videoRef}
              src={bearSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              tabIndex={-1}
              className="broadcast-background__video"
            />
            <div
              className="broadcast-background__edge-fade"
              aria-hidden="true"
            />
          </>
        ) : (
          <>
            <video
              ref={videoRef}
              src={bearSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              tabIndex={-1}
              className="broadcast-background__video broadcast-background__video--bear"
            />
            <div
              className="broadcast-background__edge-fade broadcast-background__edge-fade--bear"
              aria-hidden="true"
            />
            <video
              src={bellaSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              tabIndex={-1}
              className="broadcast-background__video broadcast-background__video--bella"
            />
            <div
              className="broadcast-background__edge-fade broadcast-background__edge-fade--bella"
              aria-hidden="true"
            />
          </>
        ))}

      <div className="film-grain broadcast-background__grain" />
    </div>
  );
}

export function TaleOfTheTape() {
  const { bearVideo, bellaVideo } = TALE_OF_THE_TAPE;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full"
    >
      <div
        className="broadcast-plate"
        style={
          {
            "--standoff-aspect": String(TALE_OF_THE_TAPE.videoAspectRatio),
          } as React.CSSProperties
        }
      >
        {/* Layer 1 — background */}
        <BroadcastBackground bearSrc={bearVideo} bellaSrc={bellaVideo} />

        {/* Layer 2 — single title card floating above background */}
        <div className="broadcast-title-card">
          <div className="broadcast-title-card__content">
            <header className="broadcast-header">
              <p className="broadcast-header__eyebrow">Main Event</p>
              <h2 className={`broadcast-header__title ${bebasNeue.className}`}>
                The Standoff
              </h2>
              <p className="broadcast-header__date">July 4, 2026</p>
              <p className="broadcast-header__location">
                Torrington, Connecticut
              </p>
            </header>

            <div className="broadcast-center-composition">
              <BroadcastVsEmblem />
              <FightStatsTable />
              <div className="broadcast-winner-panel">
                <p className="broadcast-winner-label">Winner</p>
                <p className={`broadcast-winner-name ${bebasNeue.className}`}>
                  BELLA
                </p>
                <p className="broadcast-winner-tagline">Protected the Boy.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
