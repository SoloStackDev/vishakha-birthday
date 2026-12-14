"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { LoveLetterContent } from "@/types/love";
import { FloatingHearts } from "./FloatingHearts";
import { SectionHeading } from "./SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

interface LoveLetterProps {
  letter: LoveLetterContent;
  partnerName: string;
}

export function LoveLetter({ letter, partnerName }: LoveLetterProps) {
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!opened) {
      setShowLetter(false);
      return;
    }
    const t = setTimeout(() => setShowLetter(true), reduceMotion ? 0 : 1100);
    return () => clearTimeout(t);
  }, [opened, reduceMotion]);

  useEffect(() => {
    if (!showLetter) return;
    const t = setTimeout(
      () => letterRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" }),
      250,
    );
    return () => clearTimeout(t);
  }, [showLetter, reduceMotion]);

  return (
    <section id="letter" className="relative overflow-hidden bg-blush/35 py-24 sm:py-32">
      <FloatingHearts count={6} />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow="sealed with love" title="A Letter for You" />

        {/* Envelope */}
        <div className="mt-32 flex flex-col items-center sm:mt-40">
          <motion.button
            type="button"
            onClick={() => setOpened(true)}
            disabled={opened}
            aria-label={opened ? "Envelope opened" : "Open the love letter"}
            whileHover={opened ? undefined : { y: -6, rotate: -1 }}
            animate={opened ? { scale: 0.92 } : { scale: 1 }}
            transition={{ duration: 0.6, ease }}
            className="relative aspect-[3/2] w-full max-w-md cursor-pointer [perspective:1400px] focus-visible:outline-none disabled:cursor-default"
          >
            {/* back */}
            <div className="absolute inset-0 rounded-xl bg-[#e7bfc6] shadow-soft" />

            {/* letter peeking out */}
            <motion.div
              initial={false}
              animate={{ y: opened ? "-52%" : "0%" }}
              transition={{ duration: 0.9, delay: opened ? 0.45 : 0, ease }}
              className="paper absolute inset-x-[7%] top-[5%] bottom-[8%] z-10 flex items-start justify-center rounded-md pt-5 shadow-sm"
            >
              <span className="font-hand text-2xl text-wine sm:text-3xl">for {partnerName}</span>
            </motion.div>

            {/* front pocket */}
            <div
              className="absolute inset-0 z-20 rounded-xl bg-blush shadow-[inset_0_-12px_30px_-20px_rgb(114_47_66/0.4)]"
              style={{ clipPath: "polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)" }}
            />
            <div
              aria-hidden
              className="absolute inset-0 z-20 rounded-xl"
              style={{
                clipPath: "polygon(0 100%, 50% 50%, 100% 100%)",
                background: "linear-gradient(to top, rgb(114 47 66 / 0.06), transparent)",
              }}
            />

            {/* flap */}
            <motion.div
              initial={false}
              animate={{ rotateX: opened ? 180 : 0, zIndex: opened ? 5 : 30 }}
              transition={{
                rotateX: { duration: 0.7, ease },
                zIndex: { delay: opened ? 0.35 : 0 },
              }}
              className="absolute inset-x-0 top-0 h-[56%] origin-top rounded-t-xl bg-[#ecc6cc] [backface-visibility:visible]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />

            {/* wax seal */}
            <motion.div
              initial={false}
              animate={opened ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute top-[56%] left-1/2 z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-wine shadow-[0_4px_12px_rgb(114_47_66/0.45)] ring-4 ring-wine/30"
            >
              <Heart className="h-6 w-6 fill-blush text-blush" />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {!opened && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="mt-8 font-hand text-2xl text-dusty"
              >
                tap to open
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* The letter */}
        <AnimatePresence>
          {showLetter && (
            <motion.div
              ref={letterRef}
              initial={{ opacity: 0, y: 60, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 1, ease }}
              className="paper paper-ruled relative mx-auto mt-12 max-w-2xl scroll-mt-8 rounded-sm px-7 pt-10 pb-8 shadow-[0_30px_60px_-25px_rgb(73_54_56/0.45)] sm:px-14"
            >
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.35, delayChildren: 0.4 } } }}
                className="font-hand text-[1.45rem] leading-[2.5rem] text-ink sm:text-[1.65rem]"
              >
                {[letter.greeting, ...letter.paragraphs].map((text, i) => (
                  <motion.p
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
                      show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9 } },
                    }}
                    className={i === 0 ? "text-wine" : "mt-[2.5rem] first:mt-0"}
                  >
                    {text}
                  </motion.p>
                ))}
                <motion.div
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.9 } } }}
                  className="mt-[2.5rem] text-right"
                >
                  <p>{letter.closing}</p>
                  <p className="text-[1.9rem] text-wine sm:text-[2.2rem]">{letter.signature} ♥</p>
                </motion.div>
              </motion.div>

              <button
                type="button"
                onClick={() => setOpened(false)}
                className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-dusty uppercase transition-colors hover:text-wine"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Seal it again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
