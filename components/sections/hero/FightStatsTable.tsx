import { HERO_FIGHT_STATS } from "@/lib/constants";
import { bebasNeue } from "@/lib/fonts";

function StarRating({ filled, total = 5 }: { filled: number; total?: number }) {
  return (
    <span className="inline-flex gap-0.5">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`broadcast-star ${
            i < filled ? "broadcast-star--filled" : "broadcast-star--empty"
          }`}
        >
          ★
        </span>
      ))}
    </span>
  );
}

export function FightStatsTable() {
  return (
    <div className={`broadcast-stats ${bebasNeue.className}`}>
      {HERO_FIGHT_STATS.map((stat) => (
        <div key={stat.label} className="broadcast-stats-row">
          <div className="broadcast-stats-value broadcast-stats-value--left">
            {"stars" in stat && stat.stars ? (
              <StarRating filled={stat.bear as number} />
            ) : (
              <span>{stat.bear as string}</span>
            )}
          </div>
          <p className="broadcast-stats-label">{stat.label}</p>
          <div className="broadcast-stats-value broadcast-stats-value--right">
            {"stars" in stat && stat.stars ? (
              <StarRating filled={stat.bella as number} />
            ) : (
              <span>{stat.bella as string}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
