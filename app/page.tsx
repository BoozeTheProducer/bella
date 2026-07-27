import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { FightCard } from "@/components/sections/FightCard";
import { TheStory } from "@/components/sections/TheStory";
import { KeepingStoryAlive } from "@/components/sections/KeepingStoryAlive";
import { Tokenomics } from "@/components/sections/Tokenomics";
import { HowToBuy } from "@/components/sections/HowToBuy";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <CinematicHero />
        <FightCard />
        <TheStory />
        <KeepingStoryAlive />
        <Tokenomics />
        <HowToBuy />
      </main>
      <Footer />
    </>
  );
}
