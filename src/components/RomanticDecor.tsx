"use client";

import { motion } from "framer-motion";

function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 21s-6.7-4.35-9.33-8.1C.5 9.7 1.4 5.8 4.6 4.3c1.9-.9 4.1-.35 5.4 1.2C11.3 3.95 13.5 3.4 15.4 4.3c3.2 1.5 4.1 5.4 1.93 8.6C18.7 16.65 12 21 12 21z" />
    </svg>
  );
}

function Bear({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden>
      <circle cx="16" cy="16" r="10" />
      <circle cx="48" cy="16" r="10" />
      <ellipse cx="32" cy="34" rx="22" ry="20" />
      <circle cx="24" cy="32" r="3.2" fill="#fff6f8" />
      <circle cx="40" cy="32" r="3.2" fill="#fff6f8" />
      <ellipse cx="32" cy="40" rx="5" ry="3.5" fill="#fff6f8" />
      <circle cx="30.2" cy="39" r="1.1" />
      <circle cx="33.8" cy="39" r="1.1" />
    </svg>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6L12 2z" />
    </svg>
  );
}

const items = [
  { type: "heart" as const, left: "6%", top: "18%", size: 28, delay: 0, dur: 7, x: 18, y: -28, color: "text-[var(--rose)]", opacity: 0.85 },
  { type: "bear" as const, left: "78%", top: "16%", size: 40, delay: 0.4, dur: 9, x: -22, y: 20, color: "text-[var(--rose-soft)]", opacity: 0.8 },
  { type: "heart" as const, left: "88%", top: "48%", size: 24, delay: 0.8, dur: 6.5, x: -14, y: -22, color: "text-[var(--rose)]", opacity: 0.75 },
  { type: "sparkle" as const, left: "18%", top: "42%", size: 20, delay: 0.2, dur: 5.5, x: 12, y: -18, color: "text-[var(--peach)]", opacity: 0.9 },
  { type: "bear" as const, left: "12%", top: "62%", size: 34, delay: 1.1, dur: 8.5, x: 20, y: -16, color: "text-[var(--rose)]", opacity: 0.7 },
  { type: "heart" as const, left: "70%", top: "68%", size: 30, delay: 0.5, dur: 7.2, x: -18, y: -26, color: "text-[var(--rose-soft)]", opacity: 0.8 },
  { type: "sparkle" as const, left: "48%", top: "12%", size: 18, delay: 1.4, dur: 5, x: 10, y: 14, color: "text-[var(--rose)]", opacity: 0.85 },
  { type: "heart" as const, left: "42%", top: "28%", size: 18, delay: 0.9, dur: 6, x: -10, y: -20, color: "text-[var(--rose)]", opacity: 0.65 },
  { type: "bear" as const, left: "58%", top: "8%", size: 28, delay: 1.6, dur: 10, x: 16, y: 18, color: "text-[var(--rose-soft)]", opacity: 0.7 },
  { type: "heart" as const, left: "30%", top: "8%", size: 24, delay: 0.3, dur: 8, x: 14, y: 22, color: "text-[var(--rose)]", opacity: 0.75 },
  { type: "sparkle" as const, left: "92%", top: "28%", size: 16, delay: 1.8, dur: 4.8, x: -8, y: 16, color: "text-[var(--peach)]", opacity: 0.85 },
  { type: "heart" as const, left: "4%", top: "38%", size: 20, delay: 1.2, dur: 6.8, x: 16, y: -14, color: "text-[var(--rose-soft)]", opacity: 0.7 },
  { type: "heart" as const, left: "50%", top: "45%", size: 22, delay: 0.6, dur: 6.2, x: 12, y: -24, color: "text-[var(--rose)]", opacity: 0.7 },
  { type: "bear" as const, left: "35%", top: "70%", size: 30, delay: 1.3, dur: 8, x: -16, y: -18, color: "text-[var(--rose-soft)]", opacity: 0.65 },
  { type: "sparkle" as const, left: "85%", top: "70%", size: 18, delay: 0.7, dur: 5.2, x: -12, y: -20, color: "text-[var(--peach)]", opacity: 0.8 },
];

function Symbol({ type }: { type: "heart" | "bear" | "sparkle" }) {
  if (type === "bear") return <Bear className="h-full w-full" />;
  if (type === "sparkle") return <Sparkle className="h-full w-full" />;
  return <Heart className="h-full w-full" />;
}

type Props = {
  variant?: "hero" | "page";
};

export function RomanticDecor({ variant = "hero" }: Props) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        variant === "hero" ? "z-[3]" : "fixed z-[3]"
      }`}
      aria-hidden
    >
      {items.map((item, i) => (
        <motion.div
          key={`${item.type}-${i}`}
          className={`absolute ${item.color}`}
          style={{
            left: item.left,
            top: item.top,
            width: item.size,
            height: item.size,
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: [0, item.opacity, item.opacity * 0.75, item.opacity, 0],
            x: [0, item.x, item.x * 0.4, -item.x * 0.3, 0],
            y: [0, item.y, item.y * 0.5, item.y * 1.15, 0],
            rotate: [0, 12, -8, 10, 0],
            scale: [0.85, 1.08, 0.95, 1.05, 0.85],
          }}
          transition={{
            duration: item.dur,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Symbol type={item.type} />
        </motion.div>
      ))}

      {/* rising hearts — more active romance */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={`rise-${i}`}
          className="absolute text-[var(--rose)]"
          style={{
            left: `${12 + i * 18}%`,
            bottom: "-5%",
            width: 14 + (i % 3) * 6,
            height: 14 + (i % 3) * 6,
          }}
          animate={{
            y: [0, -520 - i * 40],
            x: [0, (i % 2 === 0 ? 30 : -28), 10],
            opacity: [0, 0.55, 0.4, 0],
            rotate: [0, i % 2 === 0 ? 25 : -20],
            scale: [0.7, 1.1, 0.9],
          }}
          transition={{
            duration: 9 + i * 1.2,
            delay: i * 1.4,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          <Heart className="h-full w-full" />
        </motion.div>
      ))}
    </div>
  );
}
