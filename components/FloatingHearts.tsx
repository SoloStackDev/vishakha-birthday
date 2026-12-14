import { Heart } from "lucide-react";

interface FloatingHeartsProps {
  count?: number;
  /** "rose" for light backgrounds, "light" for dark ones. */
  tone?: "rose" | "light";
  className?: string;
}

/** Deterministic pseudo-random so server and client render identically. */
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
}

/** Subtle hearts drifting upward. Pure CSS, hidden when reduced motion is on. */
export function FloatingHearts({ count = 10, tone = "rose", className = "" }: FloatingHeartsProps) {
  const color = tone === "light" ? "text-blush" : "text-dusty";
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        const style = {
          left: `${(seeded(i, 1) * 100).toFixed(2)}%`,
          "--s": (0.5 + seeded(i, 2) * 0.8).toFixed(2),
          "--o": (0.18 + seeded(i, 3) * 0.3).toFixed(2),
          "--dur": `${(16 + seeded(i, 4) * 14).toFixed(2)}s`,
          "--delay": `${(-seeded(i, 5) * 30).toFixed(2)}s`,
          "--drift": `${((seeded(i, 6) - 0.5) * 120).toFixed(1)}px`,
          "--rot": `${((seeded(i, 7) - 0.5) * 60).toFixed(1)}deg`,
        } as React.CSSProperties;
        return (
          <span key={i} className={`float-heart ${color}`} style={style}>
            <Heart className="h-4 w-4 fill-current" strokeWidth={0} />
          </span>
        );
      })}
    </div>
  );
}

/** Tiny twinkling dots, like distant stars. */
export function Particles({ count = 30, className = "" }: { count?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {Array.from({ length: count }, (_, i) => {
        // Values are rounded so the server HTML matches what the browser computes.
        const size = `${(1.5 + seeded(i, 11) * 2.5).toFixed(1)}px`;
        const style = {
          left: `${(seeded(i, 12) * 100).toFixed(2)}%`,
          top: `${(seeded(i, 13) * 100).toFixed(2)}%`,
          width: size,
          height: size,
          backgroundColor: seeded(i, 14) > 0.5 ? "#f5dde1" : "#fff8f3",
          "--dur": `${(3 + seeded(i, 15) * 5).toFixed(2)}s`,
          "--delay": `${(-seeded(i, 16) * 6).toFixed(2)}s`,
        } as React.CSSProperties;
        return <span key={i} className="twinkle" style={style} />;
      })}
    </div>
  );
}
