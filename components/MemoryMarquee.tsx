"use client";

import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Memory } from "@/types/love";

interface MemoryMarqueeProps {
  memories: Memory[];
  onOpen: (index: number) => void;
}

const tilts = [-3, 2, -1.5, 3, -2.5, 1.5];

interface RowProps {
  items: { memory: Memory; index: number }[];
  /** pixels per second; negative drifts right */
  speed: number;
  onOpen: (index: number) => void;
}

/**
 * One endlessly drifting row. It is a real horizontal scroller, so on phones it can be
 * swiped by hand: auto-drift pauses while touched and resumes shortly after.
 */
function MarqueeRow({ items, speed, onOpen }: RowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Each row holds the list twice; wrapping by half its width makes the loop seamless.
    const half = () => el.scrollWidth / 2;
    let pos = speed < 0 ? half() : 0;
    el.scrollLeft = pos;

    if (reduceMotion) return;

    let raf = 0;
    let last = 0;
    let paused = false;
    let visible = false;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    const frame = (t: number) => {
      const dt = last ? Math.min(t - last, 64) : 16;
      last = t;
      if (!paused && visible) {
        const h = half();
        pos += (speed * dt) / 1000;
        if (pos >= h) pos -= h;
        if (pos <= 0) pos += h;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(frame);
    };

    const pause = () => {
      paused = true;
      clearTimeout(resumeTimer);
    };
    const resume = () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        // continue from wherever the finger left it, wrapped into range
        const h = half();
        pos = ((el.scrollLeft % h) + h) % h || 1;
        el.scrollLeft = pos;
        last = 0;
        paused = false;
      }, 1200);
    };

    // Only animate while the row is on screen (saves battery on phones).
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    el.addEventListener("pointerdown", pause);
    el.addEventListener("pointerup", resume);
    el.addEventListener("pointercancel", resume);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", resume);
    const onWheel = () => {
      pause();
      resume();
    };
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer);
      io.disconnect();
      el.removeEventListener("pointerdown", pause);
      el.removeEventListener("pointerup", resume);
      el.removeEventListener("pointercancel", resume);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", resume);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
    };
  }, [speed, reduceMotion]);

  return (
    <div
      ref={ref}
      className="overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex w-max py-6">
        {[0, 1].map((copy) =>
          items.map(({ memory, index }, i) => (
            <li key={`${copy}-${memory.src}`} className="shrink-0 px-2.5 sm:px-4" aria-hidden={copy === 1}>
              <button
                type="button"
                tabIndex={copy === 1 ? -1 : 0}
                onClick={() => onOpen(index)}
                style={{ rotate: `${tilts[i % tilts.length]}deg` }}
                className="block w-32 bg-white p-2 pb-6 shadow-polaroid transition-transform duration-300 hover:scale-105 hover:rotate-0! focus-visible:ring-2 focus-visible:ring-dusty focus-visible:outline-none sm:w-44 sm:p-2.5 sm:pb-8 lg:w-52"
                aria-label={`Open photo: ${memory.caption ?? memory.alt}`}
              >
                <span className="relative block aspect-[4/5] overflow-hidden bg-blush/40">
                  <Image
                    src={memory.src}
                    alt={copy === 1 ? "" : memory.alt}
                    fill
                    sizes="(min-width: 1024px) 208px, (min-width: 640px) 176px, 128px"
                    className="pointer-events-none object-cover select-none"
                    draggable={false}
                  />
                </span>
              </button>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

/** Two rows of polaroids drifting in opposite directions. */
export function MemoryMarquee({ memories, onOpen }: MemoryMarqueeProps) {
  const indexed = memories.map((memory, index) => ({ memory, index }));
  const rowA = indexed.filter((_, i) => i % 2 === 0);
  const rowB = indexed.filter((_, i) => i % 2 === 1);

  return (
    <div
      className="relative -my-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      aria-label="Our memories, drifting by"
      role="region"
    >
      <MarqueeRow items={rowA} speed={28} onOpen={onOpen} />
      <MarqueeRow items={rowB} speed={-22} onOpen={onOpen} />
    </div>
  );
}
