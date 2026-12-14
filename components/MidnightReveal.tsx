"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { parseLocalDate } from "@/lib/relationshipTime";
import { AnimatedValue } from "./AnimatedNumber";
import { FloatingHearts, Particles } from "./FloatingHearts";

const ease = [0.22, 1, 0.36, 1] as const;

type Phase = "checking" | "locked" | "open";

interface MidnightRevealProps {
  /** Local time the site unlocks, e.g. "2026-12-15T00:00". null = no popup. */
  revealAt: string | null;
  children: React.ReactNode;
}

/**
 * Covers the site with a countdown until `revealAt`, then fades away at exactly that
 * second and replays the page's entrance animations. After that time it never shows.
 */
export function MidnightReveal({ revealAt, children }: MidnightRevealProps) {
  const target = useMemo(() => (revealAt ? parseLocalDate(revealAt).getTime() : null), [revealAt]);
  // "checking" until mounted: only the visitor's own clock knows whether it's midnight yet.
  const [phase, setPhase] = useState<Phase>(target === null ? "open" : "checking");
  const [secondsLeft, setSecondsLeft] = useState(0);
  // bumping this remounts the page so the hero animates in as the popup leaves
  const [round, setRound] = useState(0);
  const wasLocked = useRef(false);

  useEffect(() => {
    if (target === null) return;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const tick = () => {
      clearTimeout(timer);
      const ms = target - Date.now();
      if (ms <= 0) {
        if (!wasLocked.current) {
          setPhase("open"); // opened after midnight: no popup at all
          return;
        }
        // she was watching: let 00:00:00 land, then fade away
        setSecondsLeft(0);
        timer = setTimeout(() => {
          setRound((r) => r + 1);
          setPhase("open");
        }, 700);
        return;
      }
      wasLocked.current = true;
      setPhase("locked");
      setSecondsLeft(Math.ceil(ms / 1000));
      // wake up right as the next whole second ticks over, so 00:00:00 lands on time
      timer = setTimeout(tick, (ms % 1000 || 1000) + 5);
    };

    tick();
    // phones pause timers in background tabs; recheck the clock when she comes back
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [target]);

  // no scrolling the page underneath while it's locked
  useEffect(() => {
    if (phase === "open") return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [phase]);

  const days = Math.floor(secondsLeft / 86400);
  const units = [
    ...(days > 0 ? [{ label: days === 1 ? "Day" : "Days", value: days, pad: false }] : []),
    { label: "Hours", value: Math.floor((secondsLeft % 86400) / 3600), pad: true },
    { label: "Minutes", value: Math.floor((secondsLeft % 3600) / 60), pad: true },
    { label: "Seconds", value: secondsLeft % 60, pad: true },
  ];

  return (
    <>
      <div key={round}>{children}</div>

      <AnimatePresence>
        {phase !== "open" && (
          <motion.div
            key="midnight-gate"
            role="dialog"
            aria-modal="true"
            aria-label="Countdown to midnight"
            initial={false}
            animate={{ backgroundColor: phase === "locked" ? "#2a1018" : "#fff8f3" }}
            exit={
              wasLocked.current
                ? { opacity: 0, scale: 1.06, filter: "blur(10px)", transition: { duration: 1.6, ease } }
                : { opacity: 0, transition: { duration: 0.25 } }
            }
            transition={{ duration: 0.6 }}
            className="grain fixed inset-0 z-[60] flex items-center justify-center overflow-hidden px-4 text-cream"
            style={{ backgroundColor: "#fff8f3" }}
          >
            {phase === "locked" && (
              <>
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(114_47_66/0.6)_0%,transparent_70%)]"
                />
                <Particles count={45} />
                <FloatingHearts count={10} tone="light" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease }}
                  className="relative flex flex-col items-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.18, 1, 1.12, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Heart className="h-7 w-7 fill-dusty text-dusty sm:h-9 sm:w-9" />
                  </motion.div>

                  <ol className="mt-8 flex items-start gap-2 sm:gap-5" aria-live="off">
                    {units.map((unit, i) => (
                      <li key={unit.label} className="flex items-start gap-2 sm:gap-5">
                        {i > 0 && (
                          <span aria-hidden className="font-serif text-5xl leading-none text-dusty/60 sm:text-8xl lg:text-9xl">
                            :
                          </span>
                        )}
                        <span className="flex flex-col items-center">
                          <span className="font-serif text-6xl leading-none font-medium sm:text-8xl lg:text-9xl">
                            <AnimatedValue value={unit.value} pad={unit.pad} />
                          </span>
                          <span className="mt-3 text-[0.6rem] font-semibold tracking-[0.3em] text-blush/70 uppercase sm:text-xs">
                            {unit.label}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
