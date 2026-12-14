"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Image from "next/image";
import type { LoveConfig } from "@/types/love";
import { FloatingHearts, Particles } from "./FloatingHearts";

const ease = [0.22, 1, 0.36, 1] as const;

interface ForeverSectionProps {
  forever: LoveConfig["forever"];
  partnerName: string;
}

export function ForeverSection({ forever, partnerName }: ForeverSectionProps) {
  return (
    <section
      id="forever"
      className="grain relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-wine px-6 py-28 text-cream"
    >
      {forever.backgroundImage && (
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <Image
            src={forever.backgroundImage}
            alt=""
            fill
            sizes="100vw"
            className="slow-zoom object-cover opacity-30 mix-blend-luminosity"
          />
        </div>
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(114_47_66/0.55)_0%,rgb(58_22_33/0.92)_75%)]"
      />
      <Particles count={40} className="-z-10" />
      <FloatingHearts count={12} tone="light" className="-z-10" />

      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="font-hand text-2xl text-blush/80 sm:text-3xl"
        >
          and in every universe,
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.6, delay: 0.2, ease }}
          className="mt-5 font-serif text-[2.6rem] leading-[1.08] font-medium italic sm:text-6xl md:text-7xl"
        >
          {forever.heading}
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.9, ease }}
          className="mx-auto mt-10 h-px w-32 origin-center bg-blush/50"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 1.3 }}
          className="mt-8 font-hand text-3xl text-blush sm:text-4xl"
        >
          — always, {partnerName}
        </motion.p>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 1.8 }}
          className="mt-24 flex flex-col items-center gap-6"
        >
          <p className="text-sm tracking-[0.25em] text-cream/70 uppercase">{forever.footer}</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-xs tracking-widest text-cream/80 uppercase transition-colors hover:bg-cream/10"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Back to the beginning
          </a>
        </motion.footer>
      </div>
    </section>
  );
}
