"use client";

import { AnimatePresence, motion } from "framer-motion";

/** A number whose digits roll upward each time the value changes. */
export function AnimatedValue({ value, pad }: { value: number | null; pad: boolean }) {
  const text = value === null ? "--" : pad ? String(value).padStart(2, "0") : String(value);
  return (
    <span className="relative inline-flex h-[1.1em] overflow-hidden lining-nums tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
