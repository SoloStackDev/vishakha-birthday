"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface MusicPlayerProps {
  src: string;
  title: string;
}

/**
 * Optional background music. Never autoplays: audio only starts when the button is pressed.
 * The button stays hidden if the music file doesn't exist.
 */
export function MusicPlayer({ src, title }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(src, { method: "HEAD" })
      .then((res) => !cancelled && setAvailable(res.ok))
      .catch(() => !cancelled && setAvailable(false));
    return () => {
      cancelled = true;
    };
  }, [src]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0;
      try {
        await audio.play();
        // gentle fade-in
        const fade = setInterval(() => {
          audio.volume = Math.min(0.6, audio.volume + 0.05);
          if (audio.volume >= 0.6) clearInterval(fade);
        }, 80);
      } catch {
        setAvailable(false);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={available ? src : undefined}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setAvailable(false)}
      />
      <AnimatePresence>
        {available && (
          <motion.button
            type="button"
            onClick={toggle}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
            aria-pressed={playing}
            className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-wine/95 py-3 pr-4 pl-3 text-cream shadow-soft backdrop-blur transition-colors hover:bg-wine focus-visible:ring-2 focus-visible:ring-dusty focus-visible:ring-offset-2 focus-visible:outline-none sm:right-6 sm:bottom-6"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cream/15">
              {playing ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Music2 className="h-3.5 w-3.5" />}
            </span>
            <span className="flex h-4 items-end gap-[3px]" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="w-[3px] rounded-full bg-blush"
                  animate={playing ? { height: ["30%", "100%", "45%", "80%", "30%"] } : { height: "30%" }}
                  transition={playing ? { duration: 1.1 + i * 0.15, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
                />
              ))}
            </span>
            <span className="hidden text-xs tracking-wide sm:inline">{title}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
