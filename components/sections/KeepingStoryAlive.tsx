import { AnimateIn } from "@/components/ui/AnimateIn";
import { BroadcastTransitionBanner } from "@/components/ui/BroadcastTransitionBanner";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { CONTRACT_ADDRESS, LINKS } from "@/lib/constants";

export function KeepingStoryAlive() {
  return (
    <>
      <BroadcastTransitionBanner>FROM HERO TO LEGACY</BroadcastTransitionBanner>

      <section id="token" className="story-bridge-section">
        <div className="story-bridge-section__inner">
          <AnimateIn>
            <div className="story-bridge-section__copy">
              <p>
                For thousands of years, dogs have stood beside humanity as our
                most loyal companions. They have protected us, comforted us, and
                earned a place unlike any other animal.
              </p>
              <p>
                Bella reminded the world exactly why that bond is so special when
                she risked everything to protect a six-year-old boy from a black
                bear. Millions witnessed an act of pure courage—one that deserved
                to be remembered long after the headlines faded.
              </p>
              <p>
                Rather than letting Bella&apos;s story become yesterday&apos;s
                news, a community came together with a shared purpose: to
                preserve her legacy.
              </p>
              <p>
                To honor her bravery and carry that story into the future, the
                community created $BELLA.
              </p>
              <p>
                Not as just another meme token, but as a lasting tribute to
                loyalty, courage, and the extraordinary bond between humans and
                dogs.
              </p>
              <p className="story-bridge-section__conclusion">
                Every holder becomes part of Bella&apos;s legacy.
              </p>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.08}>
            <div className="story-bridge-contract">
              <p className="story-bridge-contract__label">Contract Address</p>
              <code className="story-bridge-contract__address">
                {CONTRACT_ADDRESS}
              </code>
              <div className="story-bridge-contract__action">
                <CopyButton text={CONTRACT_ADDRESS} />
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.16}>
            <div className="story-bridge-actions">
              <Button
                href={LINKS.pumpFun}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="story-bridge-actions__button"
              >
                BUY ON PUMP.FUN
              </Button>
              <Button
                href={LINKS.dexScreener}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="story-bridge-actions__button"
              >
                VIEW ON DEXSCREENER
              </Button>
              <Button
                href={LINKS.solscan}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="story-bridge-actions__button"
              >
                VIEW ON SOLSCAN
              </Button>
              <CopyButton
                text={CONTRACT_ADDRESS}
                size="large"
                className="story-bridge-actions__button story-bridge-actions__copy"
              />
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
