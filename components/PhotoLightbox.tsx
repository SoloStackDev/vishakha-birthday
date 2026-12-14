"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Memory } from "@/types/love";

interface PhotoLightboxProps {
  memories: Memory[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function PhotoLightbox({ memories, index, onClose, onNavigate }: PhotoLightboxProps) {
  const [direction, setDirection] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const memory = memories[index];
  const total = memories.length;

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      onNavigate((index + step + total) % total);
    },
    [index, total, onNavigate],
  );

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      previousFocus?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#1e1416]/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 text-cream/80 sm:px-6" onClick={(e) => e.stopPropagation()}>
        <span className="text-xs tracking-[0.3em] tabular-nums">
          {index + 1} / {total}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="rounded-full p-2 transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-dusty focus-visible:outline-none"
          aria-label="Close photo"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={memory.src}
            custom={direction}
            variants={{
              enter: (d: number) => ({ x: d >= 0 ? 80 : -80, opacity: 0, scale: 0.98 }),
              center: { x: 0, opacity: 1, scale: 1 },
              exit: (d: number) => ({ x: d >= 0 ? -80 : 80, opacity: 0, scale: 0.98 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={onDragEnd}
            className="absolute inset-4 cursor-grab active:cursor-grabbing sm:inset-x-20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={memory.src}
              alt={memory.alt}
              fill
              sizes="100vw"
              className="pointer-events-none object-contain select-none"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute top-1/2 left-2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-cream transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-dusty focus-visible:outline-none sm:block"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute top-1/2 right-2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-cream transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-dusty focus-visible:outline-none sm:block"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <div className="min-h-20 px-6 pt-2 pb-6 text-center" onClick={(e) => e.stopPropagation()}>
        {memory.caption && <p className="font-hand text-2xl text-cream sm:text-3xl">{memory.caption}</p>}
        {memory.date && <p className="mt-1 text-xs tracking-[0.3em] text-dusty uppercase">{memory.date}</p>}
        <p className="mt-2 text-xs text-cream/40 sm:hidden">swipe to see more</p>
      </div>
    </motion.div>
  );
}
