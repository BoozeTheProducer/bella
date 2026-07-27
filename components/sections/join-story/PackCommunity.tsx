import { AnimateIn } from "@/components/ui/AnimateIn";
import { LINKS } from "@/lib/constants";
import { bebasNeue } from "@/lib/fonts";

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function TelegramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

export function PackCommunity() {
  return (
    <section className="community-final">
      <div className="community-content">
        <AnimateIn className="community-content__copy">
          <h2 className={`community-content__headline ${bebasNeue.className}`}>
            JOIN OUR COMMUNITY.
          </h2>
          <p className="community-content__subtitle">
            Because a united pack is stronger than any bear market.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.08}>
          <div className="community-content__actions">
            <a
              href={LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="community-content__social-link"
              aria-label="Follow on X"
            >
              <XIcon className="community-content__icon" />
            </a>
            <a
              href={LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="community-content__social-link"
              aria-label="Join Telegram"
            >
              <TelegramIcon className="community-content__icon" />
            </a>
          </div>
        </AnimateIn>
      </div>

      <div className="community-image-layer" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/the-pack.png"
          alt=""
          width={1920}
          height={1080}
          className="community-image"
          decoding="async"
        />
      </div>
    </section>
  );
}
