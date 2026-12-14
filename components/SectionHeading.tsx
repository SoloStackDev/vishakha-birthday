"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className = "" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`mx-auto max-w-2xl text-center ${className}`}
    >
      <p className="font-hand text-2xl text-dusty">{eyebrow}</p>
      <h2 className="mt-2 font-serif text-4xl leading-tight font-medium text-wine sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">{description}</p>}
      <div className="mx-auto mt-7 flex items-center justify-center gap-3 text-dusty/60" aria-hidden>
        <span className="h-px w-12 bg-current" />
        <span className="text-xs">♥</span>
        <span className="h-px w-12 bg-current" />
      </div>
    </motion.div>
  );
}
