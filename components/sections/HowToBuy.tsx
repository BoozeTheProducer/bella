import { AnimateIn } from "@/components/ui/AnimateIn";
import { BroadcastTransitionBanner } from "@/components/ui/BroadcastTransitionBanner";
import { bebasNeue } from "@/lib/fonts";
import { BuyInfographic } from "./join-story/BuyInfographic";
import { PackCommunity } from "./join-story/PackCommunity";

export function HowToBuy() {
  return (
    <>
      <BroadcastTransitionBanner>HOW TO BUY</BroadcastTransitionBanner>

      <section id="buy" className="join-story-section join-story-section--buy">
        <div className="join-story-section__inner">
          <AnimateIn className="join-story-section__header">
            <h2 className={`join-story-section__title ${bebasNeue.className}`}>
              BUY $BELLA IN FOUR STEPS
            </h2>
          </AnimateIn>

          <AnimateIn delay={0.08}>
            <BuyInfographic />
          </AnimateIn>
        </div>
      </section>

      <BroadcastTransitionBanner id="community" compact>
        JOIN THE PACK
      </BroadcastTransitionBanner>

      <PackCommunity />
    </>
  );
}
