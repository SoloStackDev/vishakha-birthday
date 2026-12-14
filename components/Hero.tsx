"use client";

import { motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import Image from "next/image";
import type { LoveConfig } from "@/types/love";
import { FloatingHearts } from "./FloatingHearts";

const ease = [0.22, 1, 0.36, 1] as const;

interface HeroProps {
  hero: LoveConfig["hero"];
  partnerName: string;
}

/** Splits the heading so the highlighted phrase can be styled differently. */
function splitHeading(heading: string, highlight?: string) {
  const idx = highlight ? heading.indexOf(highlight) : -1;
  if (!highlight || idx === -1) return [{ text: heading, highlight: false }];
  return [
    { text: heading.slice(0, idx), highlight: false },
    { text: highlight, highlight: true },
    { text: heading.slice(idx + highlight.length), highlight: false },
  ].filter((part) => part.text.trim().length > 0);
}

export function Hero({ hero, partnerName }: HeroProps) {
  const parts = splitHeading(hero.heading, hero.headingHighlight);
  let wordIndex = 0;

  return (
    <section id="home" className="relative isolate overflow-hidden bg-cream">
      <FloatingHearts count={9} className="-z-10" />
      {/* soft blush glow, not a loud gradient */}
      <div
        aria-hidden
        className="absolute top-[-10%] right-[-10%] -z-10 h-[60vmax] w-[60vmax] rounded-full bg-blush/50 blur-3xl"
      />

      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-16">
        {/* Text */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="font-hand text-2xl text-dusty sm:text-3xl"
          >
            for {partnerName}
          </motion.p>

          <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.05] font-medium text-wine sm:text-6xl xl:text-7xl">
            {parts.map((part, p) => (
              <span key={p} className={part.highlight ? "text-dusty italic" : undefined}>
                {part.text
                  .trim()
                  .split(/\s+/)
                  .map((word) => {
                    const i = wordIndex++;
                    return (
                      <span key={i}>
                      <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                        <motion.span
                          className="inline-block"
                          initial={{ y: "110%" }}
                          animate={{ y: 0 }}
                          transition={{ duration: 0.9, delay: 0.35 + i * 0.07, ease }}
                        >
                          {word}
                        </motion.span>
                      </span>{" "}
                      </span>
                    );
                  })}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease }}
            className="mx-auto mt-6 max-w-md text-lg text-ink/70 lg:mx-0"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.4, ease }}
            className="mt-9"
          >
            <a
              href="#together"
              className="group inline-flex items-center gap-2.5 rounded-full bg-wine px-8 py-4 text-sm font-medium tracking-wide text-cream shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5e2536] focus-visible:ring-2 focus-visible:ring-dusty focus-visible:ring-offset-4 focus-visible:ring-offset-cream focus-visible:outline-none"
            >
              {hero.ctaLabel}
              <Heart className="h-4 w-4 fill-dusty text-dusty transition-transform duration-300 group-hover:scale-125" />
            </a>
          </motion.div>
        </div>

        {/* Photo */}
        <div className="relative order-1 mx-auto w-full max-w-[22rem] sm:max-w-sm lg:order-2 lg:max-w-none">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 2rem)", opacity: 0.4 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)", opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.1, ease }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft lg:max-h-[78svh]"
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.25 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.4, ease }}
            >
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, (min-width: 640px) 384px, 90vw"
                className="object-cover"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 rounded-[2rem] ring-1 ring-white/30 ring-inset" />
          </motion.div>

          {hero.accentImage && (
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: -14 }}
              animate={{ opacity: 1, y: 0, rotate: -7 }}
              transition={{ duration: 1.2, delay: 1.1, ease }}
              className="absolute -bottom-8 -left-4 w-28 bg-white p-2 pb-7 shadow-polaroid sm:-left-10 sm:w-36 lg:-left-14 lg:w-40"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={hero.accentImage}
                  alt={hero.accentImageAlt ?? ""}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <p className="absolute inset-x-0 bottom-1 text-center font-hand text-lg text-ink/80">you &amp; me</p>
            </motion.div>
          )}
        </div>
      </div>

      <motion.a
        href="#together"
        aria-label="Scroll to our story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2 }, y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-dusty md:block"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
