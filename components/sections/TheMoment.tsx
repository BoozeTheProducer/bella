import { AnimateIn } from "@/components/ui/AnimateIn";
import { FootagePlayer } from "@/components/ui/FootagePlayer";

const lines = ["ONE BEAR.", "ONE BOY.", "ONE HUSKY.", "ONE HERO."];

export function TheMoment() {
  return (
    <section id="moment" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <AnimateIn className="mb-16 text-center md:mb-24">
          <p className="mb-6 text-xs font-medium tracking-[0.25em] text-accent uppercase">
            The Moment
          </p>
          <div className="space-y-2 md:space-y-4">
            {lines.map((line) => (
              <h2
                key={line}
                className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
              >
                {line}
              </h2>
            ))}
          </div>
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <FootagePlayer variant="featured" />
        </AnimateIn>
      </div>
    </section>
  );
}
