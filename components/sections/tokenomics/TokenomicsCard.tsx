import { TOKENOMICS_CARDS } from "@/lib/constants";
import { bebasNeue } from "@/lib/fonts";
import { TokenomicsVisual } from "./TokenomicsVisual";

type TokenomicsCardData = (typeof TOKENOMICS_CARDS)[number];

interface TokenomicsCardProps {
  card: TokenomicsCardData;
  index: number;
}

export function TokenomicsCard({ card, index }: TokenomicsCardProps) {
  return (
    <article className="tokenomics-card">
      <div className="tokenomics-card__visual">
        <div
          className="tokenomics-card__sweep"
          aria-hidden="true"
          style={{ animationDelay: `${index * 1.5}s` }}
        />
        <div className="tokenomics-card__visual-inner">
          <TokenomicsVisual
            src={card.image}
            alt={card.title}
            objectPosition={card.objectPosition}
          />
        </div>
      </div>
      <div className="tokenomics-card__body">
        <h3 className="tokenomics-card__title">{card.title}</h3>
        <p className={`tokenomics-card__value ${bebasNeue.className}`}>
          {card.value}
        </p>
        <div className="tokenomics-card__copy">
          {card.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
