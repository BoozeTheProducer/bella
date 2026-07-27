import { BroadcastTransitionBanner } from "@/components/ui/BroadcastTransitionBanner";
import { TaleOfTheTape } from "@/components/sections/TaleOfTheTape";
import { BroadcastEvidence } from "@/components/sections/hero/BroadcastEvidence";

export function FightCard() {
  return (
    <>
      <BroadcastTransitionBanner>
        THE FIGHT NOBODY EXPECTED.
      </BroadcastTransitionBanner>

      <section id="fight-card" className="relative overflow-hidden bg-background">
        <div className="film-grain pointer-events-none absolute inset-0 z-30" />

        <TaleOfTheTape />
        <BroadcastEvidence />
      </section>

      <BroadcastTransitionBanner>THE STORY</BroadcastTransitionBanner>
    </>
  );
}
