import { ForeverSection } from "@/components/ForeverSection";
import { Hero } from "@/components/Hero";
import { LoveLetter } from "@/components/LoveLetter";
import { LoveTimer } from "@/components/LoveTimer";
import { MemoriesGallery } from "@/components/MemoriesGallery";
import { MidnightReveal } from "@/components/MidnightReveal";
import { MusicPlayer } from "@/components/MusicPlayer";
import { loveConfig } from "@/data/loveConfig";

export default function Home() {
  return (
    <MidnightReveal revealAt={loveConfig.revealAt}>
      <main>
        <Hero hero={loveConfig.hero} partnerName={loveConfig.partnerName} />
        <LoveTimer
          startDate={loveConfig.relationshipStartDate}
          heading={loveConfig.timer.heading}
          subheading={loveConfig.timer.subheading}
        />
        <MemoriesGallery memories={loveConfig.memories} />
        <LoveLetter letter={loveConfig.loveLetter} partnerName={loveConfig.partnerName} />
        <ForeverSection forever={loveConfig.forever} partnerName={loveConfig.partnerName} />
      </main>
      {loveConfig.music && <MusicPlayer src={loveConfig.music.src} title={loveConfig.music.title} />}
    </MidnightReveal>
  );
}
