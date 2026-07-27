import {
  CONTRACT_ADDRESS,
  LINKS,
  NAV_LINKS,
  PROJECT_NAME,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold tracking-[0.12em] text-white uppercase">
              {PROJECT_NAME}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Inspired by a true story. Built by a community that believes every
              boy deserves a Bella.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Navigate
            </p>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-500 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Connect
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors duration-500 hover:text-white"
                >
                  X / Twitter
                </a>
              </li>
              <li>
                <a
                  href={LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors duration-500 hover:text-white"
                >
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href={LINKS.pumpFun}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors duration-500 hover:text-white"
                >
                  Pump.fun
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <p className="text-xs text-muted/60">
            Contract:{" "}
            <span className="font-mono text-muted/80">{CONTRACT_ADDRESS}</span>
          </p>
        </div>

        <div className="footer-disclaimer">
          <p>
            $BELLA is a community-driven meme token created for entertainment
            purposes only. It has no intrinsic value, no guaranteed backing, and
            should not be considered an investment. Cryptocurrency is highly
            speculative and may result in the total loss of your investment.
            Nothing on this website constitutes financial, legal, or tax advice.
            Always do your own research (DYOR).
          </p>
          <p className="footer-disclaimer__copyright">
            &copy; 2026 The Heroic Husky ($BELLA) &bull; Community Driven
          </p>
        </div>
      </div>
    </footer>
  );
}
