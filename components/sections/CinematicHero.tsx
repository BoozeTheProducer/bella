"use client";

import { useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { HERO_IMAGE, LINKS, PROJECT_NAME, TICKER } from "@/lib/constants";
import { bebasNeue } from "@/lib/fonts";

export function CinematicHero() {
  const handleWatchFootage = useCallback(() => {
    const target = document.getElementById("standoff-evidence");
    if (!target) return;

    const header = document.querySelector("header");
    const headerHeight = header?.getBoundingClientRect().height ?? 0;
    const rect = target.getBoundingClientRect();
    const availableHeight = window.innerHeight - headerHeight;
    const targetDocTop = window.scrollY + rect.top;
    const scrollTop =
      targetDocTop - headerHeight - (availableHeight - rect.height) / 2;

    window.scrollTo({ top: Math.max(0, scrollTop), behavior: "smooth" });
  }, []);

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-background">
      {/* Image + imperceptible zoom */}
      <div className="hero-ken-burns absolute inset-0 bg-background">
        <Image
          src={HERO_IMAGE}
          alt="Bella the husky standing protectively in a driveway"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-contain object-center"
        />
      </div>

      {/* Background — dim house, soften contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 90% 110% at 18% 35%, rgba(0,0,0,0.55) 0%, transparent 62%),
            radial-gradient(ellipse 70% 90% at 8% 75%, rgba(0,0,0,0.45) 0%, transparent 55%),
            linear-gradient(105deg, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.22) 38%, transparent 68%)
          `,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-black/10 mix-blend-multiply [mask-image:linear-gradient(to_right,black_0%,black_52%,transparent_78%)]" />

      {/* Sunlight — warm rim behind Bella's right shoulder */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 38% 52% at 78% 38%, rgba(255,198,120,0.14) 0%, rgba(255,170,80,0.05) 38%, transparent 68%)",
        }}
      />

      {/* Atmospheric haze — depth between Bella and background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          background:
            "radial-gradient(ellipse 44% 58% at 70% 46%, rgba(210,200,185,0.07) 0%, rgba(180,170,155,0.03) 42%, transparent 72%)",
        }}
      />

      {/* Cinematic shadow — organic, house-cast darkness for text */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 85% 130% at 12% 28%, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.45) 38%, transparent 68%),
            radial-gradient(ellipse 55% 75% at 4% 82%, rgba(0,0,0,0.72) 0%, transparent 52%),
            radial-gradient(ellipse 120% 55% at 28% 100%, rgba(0,0,0,0.55) 0%, transparent 48%)
          `,
        }}
      />
      <div className="hero-edge-fade" aria-hidden="true" />
      <div className="film-grain pointer-events-none absolute inset-0" />

      {/* Copy */}
      <div className="relative z-10 flex h-full flex-col justify-end pb-12 pl-[calc(1.5rem+65px)] pr-6 md:justify-center md:pb-0 md:pl-[calc(3rem+65px)] md:pr-12 lg:pl-[calc(5rem+65px)] lg:pr-20">
        <div className="hero-copy max-w-xl md:max-w-lg lg:max-w-xl">
          <p className="hero-eyebrow text-[20px] font-medium text-[#C9A44D] uppercase">
            A TRUE STORY
          </p>

          <h1 className={`${bebasNeue.className} mt-8 md:mt-10`}>
            <span className="block text-[3.25rem] leading-[0.78] tracking-[0.02em] text-[#F3F1EB] sm:text-7xl md:text-8xl lg:text-[5.75rem] xl:text-[7.25rem]">
              SHE NEVER
            </span>
            <span className="mt-0.5 block text-[3.25rem] leading-[0.78] tracking-[0.02em] text-[#F3F1EB] sm:mt-1 sm:text-7xl md:text-8xl lg:text-[5.75rem] xl:text-[7.25rem]">
              HESITATED.
            </span>
          </h1>

          <p className="mt-10 max-w-[560px] text-base leading-[1.8] text-white/65 md:mt-12 md:text-lg">
            When a black bear charged toward a six-year-old boy,
            <br className="hidden sm:block" /> Bella moved toward the danger.
          </p>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row md:mt-14">
            <Button
              size="lg"
              onClick={handleWatchFootage}
              className="rounded-sm border-transparent !bg-[#C9A44D] !text-black hover:!bg-[#D8B765] active:scale-100 text-sm font-semibold tracking-[0.14em] uppercase"
            >
              Watch The Fight
            </Button>
            <Button
              href={LINKS.pumpFun}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="rounded-sm !border !border-[#C9A44D]/55 !bg-transparent !text-[#C9A44D] hover:!border-[#C9A44D] hover:!bg-[#C9A44D]/10 active:scale-100 text-sm font-semibold tracking-[0.14em] uppercase"
            >
              Buy {TICKER}
            </Button>
          </div>

          <p className="mt-14 text-[10px] font-medium tracking-[0.28em] text-white/40 uppercase md:mt-16">
            {PROJECT_NAME}
            <span className="mx-2 text-white/20">&middot;</span>
            {TICKER}
          </p>
        </div>
      </div>
    </section>
  );
}
