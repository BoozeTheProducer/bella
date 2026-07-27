import { AnimateIn } from "@/components/ui/AnimateIn";
import { MATCHUP } from "@/lib/constants";

export function TheMatchup() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-4xl">
        <AnimateIn className="mb-16 text-center md:mb-20">
          <p className="text-xs font-medium tracking-[0.25em] text-accent uppercase">
            Tale of the Tape
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            THE MATCHUP
          </h2>
        </AnimateIn>

        {/* Competitors header */}
        <AnimateIn delay={0.1}>
          <div className="mb-2 grid grid-cols-[1fr_auto_1fr] items-end gap-4 md:gap-8">
            <div className="text-right">
              <p className="text-xs tracking-[0.2em] text-muted uppercase">
                Competitor
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-white md:text-2xl lg:text-3xl">
                {MATCHUP.left.name.toUpperCase()}
              </h3>
              <p className="mt-1 text-xs text-muted/60">{MATCHUP.left.record}</p>
            </div>

            <div className="flex flex-col items-center pb-1">
              <span className="text-2xl font-bold tracking-[0.15em] text-accent md:text-3xl">
                VS
              </span>
            </div>

            <div className="text-left">
              <p className="text-xs tracking-[0.2em] text-muted uppercase">
                Competitor
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-white md:text-2xl lg:text-3xl">
                {MATCHUP.right.name.toUpperCase()}
              </h3>
              <p className="mt-1 text-xs text-muted/60">{MATCHUP.right.record}</p>
            </div>
          </div>
        </AnimateIn>

        {/* Stat comparison card */}
        <AnimateIn delay={0.2}>
          <div className="overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
            {/* Column labels — desktop */}
            <div className="hidden grid-cols-[1fr_1.2fr_1fr] border-b border-border px-8 py-5 md:grid">
              <span className="text-right text-xs font-medium tracking-[0.15em] text-muted uppercase">
                Black Bear
              </span>
              <span className="text-center text-xs font-medium tracking-[0.15em] text-muted uppercase">
                Stat
              </span>
              <span className="text-left text-xs font-medium tracking-[0.15em] text-muted uppercase">
                Bella
              </span>
            </div>

            {MATCHUP.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`grid grid-cols-[1fr_1.2fr_1fr] items-center gap-4 px-6 py-5 md:px-8 md:py-6 ${
                  index < MATCHUP.stats.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <p className="text-right text-sm font-medium text-white/70 md:text-base">
                  {stat.bear}
                </p>
                <p className="text-center text-xs font-medium tracking-[0.2em] text-muted uppercase">
                  {stat.label}
                </p>
                <p className="text-left text-sm font-semibold text-white md:text-base">
                  {stat.bella}
                </p>
              </div>
            ))}
          </div>
        </AnimateIn>

        {/* Winner card */}
        <AnimateIn delay={0.35} className="mt-8 md:mt-10">
          <div className="rounded-2xl border border-accent/20 bg-card p-8 text-center md:p-12">
            <p className="text-xs font-medium tracking-[0.25em] text-accent uppercase">
              Winner
            </p>
            <h3 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              {MATCHUP.winner.name.toUpperCase()}
            </h3>
            <div className="mx-auto mt-6 h-px w-12 bg-accent/40" />
            <p className="mt-6 text-sm tracking-[0.1em] text-muted uppercase">
              Reason
            </p>
            <p className="mt-2 text-lg text-white md:text-xl">
              {MATCHUP.winner.reason}
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
