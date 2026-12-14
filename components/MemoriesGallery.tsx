"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { Memory } from "@/types/love";
import { MemoryMarquee } from "./MemoryMarquee";
import { PhotoLightbox } from "./PhotoLightbox";
import { SectionHeading } from "./SectionHeading";

export function MemoriesGallery({ memories }: { memories: Memory[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="memories" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="snapshots of us"
          title="Our Memories"
          description="Little pieces of time I never want to forget."
        />
      </div>

      <div className="mt-10 sm:mt-14">
        <MemoryMarquee memories={memories} onOpen={setActive} />
        <p className="mt-4 text-center font-hand text-xl text-dusty sm:hidden">swipe or tap a photo ♥</p>
      </div>

      <AnimatePresence>
        {active !== null && (
          <PhotoLightbox
            memories={memories}
            index={active}
            onClose={() => setActive(null)}
            onNavigate={setActive}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
