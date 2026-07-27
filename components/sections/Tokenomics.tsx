import { AnimateIn } from "@/components/ui/AnimateIn";
import { BroadcastTransitionBanner } from "@/components/ui/BroadcastTransitionBanner";
import { TOKENOMICS_CARDS } from "@/lib/constants";
import { TokenomicsCard } from "./tokenomics/TokenomicsCard";

export function Tokenomics() {
  return (
    <>
      <BroadcastTransitionBanner>TOKENOMICS</BroadcastTransitionBanner>
      <section id="tokenomics" className="tokenomics-section">
        <div className="tokenomics-section__inner">
          <div className="tokenomics-grid">
            {TOKENOMICS_CARDS.map((card, index) => (
              <AnimateIn key={card.title} delay={index * 0.06}>
                <TokenomicsCard card={card} index={index} />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
