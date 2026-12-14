"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { type ElapsedTime, getElapsedTime, parseLocalDate } from "@/lib/relationshipTime";
import { AnimatedValue } from "./AnimatedNumber";
import { SectionHeading } from "./SectionHeading";

interface LoveTimerProps {
  startDate: string;
  heading: string;
  subheading?: string;
}

const units: { key: keyof ElapsedTime; label: string; single: string; pad: boolean }[] = [
  { key: "years", label: "Years", single: "Year", pad: false },
  { key: "months", label: "Months", single: "Month", pad: false },
  { key: "days", label: "Days", single: "Day", pad: false },
  { key: "hours", label: "Hours", single: "Hour", pad: true },
  { key: "minutes", label: "Minutes", single: "Minute", pad: true },
  { key: "seconds", label: "Seconds", single: "Second", pad: true },
];

export function LoveTimer({ startDate, heading, subheading }: LoveTimerProps) {
  const start = useMemo(() => parseLocalDate(startDate), [startDate]);
  // null until mounted, so the server and browser never disagree about "now"
  const [elapsed, setElapsed] = useState<ElapsedTime | null>(null);
  const [startLabel, setStartLabel] = useState("");

  useEffect(() => {
    setStartLabel(
      new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(start),
    );
    // Always recompute from the real clock, so the timer never drifts.
    const tick = () => setElapsed(getElapsedTime(start, new Date()));
    tick();
    let interval: ReturnType<typeof setInterval> | undefined;
    // align ticks with the start of each real second
    const align = setTimeout(() => {
      tick();
      interval = setInterval(tick, 1000);
    }, 1000 - (Date.now() % 1000));
    return () => {
      clearTimeout(align);
      if (interval) clearInterval(interval);
    };
  }, [start]);

  const notYet = start.getTime() > Date.now() && elapsed !== null;

  // Hide leading units that are still zero ("0 Years" looks odd). They appear on their own,
  // e.g. Years shows up on the first anniversary. Days, hours, minutes and seconds always show.
  const firstShown = elapsed
    ? Math.min(units.findIndex((u) => elapsed[u.key] > 0 || u.key === "days"), 2)
    : 0;
  const shownUnits = units.slice(firstShown < 0 ? 2 : firstShown);

  return (
    <section id="together" className="relative bg-blush/35 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="every single second" title={heading} />

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-14 flex flex-wrap justify-center gap-3 sm:gap-5"
          aria-live="off"
        >
          {shownUnits.map((unit) => {
            const value = elapsed ? elapsed[unit.key] : null;
            return (
              <motion.li
                key={unit.key}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="group relative flex basis-[calc((100%-1.5rem)/3)] flex-col items-center rounded-3xl sm:basis-[calc((100%-2.5rem)/3)] lg:min-w-0 lg:flex-1 lg:basis-0 border border-white/80 bg-cream/80 px-2 py-6 shadow-soft backdrop-blur-sm sm:py-8"
              >
                <span className="font-serif text-5xl leading-none font-medium text-wine sm:text-6xl lg:text-7xl">
                  <AnimatedValue value={value} pad={unit.pad} />
                </span>
                <span className="mt-3 text-[0.65rem] font-semibold tracking-[0.25em] text-dusty uppercase sm:text-xs">
                  {value === 1 ? unit.single : unit.label}
                </span>
              </motion.li>
            );
          })}
        </motion.ol>

        <p className="mt-10 text-center font-hand text-2xl text-ink/70 sm:text-3xl">
          {notYet
            ? `our story begins on ${startLabel}`
            : startLabel
              ? `since ${startLabel}, ${subheading ?? ""}`
              : " "}
        </p>
      </div>
    </section>
  );
}
