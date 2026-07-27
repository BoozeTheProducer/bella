import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WHY_CARDS } from "@/lib/constants";

export function WhyPeopleCare() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Why People Care"
          title="This isn't about hype."
          description="It's about something real. A dog who did what heroes do — without thinking twice."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {WHY_CARDS.map((card, index) => (
            <AnimateIn key={card.title} delay={index * 0.08}>
              <GlassCard className="h-full">
                <span className="text-xs font-medium tracking-[0.2em] text-accent/60">
                  {card.number}
                </span>
                <h3 className="mt-5 text-2xl font-bold text-white md:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted">
                  {card.description}
                </p>
              </GlassCard>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
