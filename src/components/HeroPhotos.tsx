"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { heroPhotos, nextPhotoIndex, pickDistinct } from "@/lib/hero-photos";

const slots = [
  { id: 0, left: "2%", top: "10%", w: "30%", max: 200, rotate: -8, interval: 4300, z: 2 },
  { id: 1, left: "28%", top: "6%", w: "26%", max: 180, rotate: 5, interval: 4900, z: 3 },
  { id: 2, left: "52%", top: "9%", w: "28%", max: 200, rotate: -4, interval: 5200, z: 2 },
  { id: 3, left: "74%", top: "5%", w: "24%", max: 170, rotate: 8, interval: 4600, z: 4 },
  { id: 4, left: "4%", top: "36%", w: "24%", max: 160, rotate: 6, interval: 5400, z: 2 },
  { id: 5, left: "26%", top: "32%", w: "28%", max: 190, rotate: -6, interval: 5000, z: 5 },
  { id: 6, left: "54%", top: "34%", w: "26%", max: 175, rotate: 4, interval: 4700, z: 3 },
  { id: 7, left: "76%", top: "30%", w: "22%", max: 155, rotate: -7, interval: 5600, z: 4 },
  { id: 8, left: "10%", top: "56%", w: "22%", max: 145, rotate: -3, interval: 5100, z: 2 },
  { id: 9, left: "38%", top: "52%", w: "24%", max: 155, rotate: 7, interval: 4800, z: 3 },
  { id: 10, left: "62%", top: "54%", w: "26%", max: 170, rotate: -5, interval: 5300, z: 4 },
  { id: 11, left: "82%", top: "50%", w: "16%", max: 120, rotate: 9, interval: 4500, z: 2 },
] as const;

export function HeroPhotos() {
  const [indices, setIndices] = useState(() =>
    Array.from({ length: slots.length }, (_, i) => i % heroPhotos.length),
  );

  useEffect(() => {
    setIndices(pickDistinct(slots.length));
  }, []);

  useEffect(() => {
    const timers = slots.map((slot) =>
      window.setInterval(() => {
        setIndices((prev) => {
          const next = [...prev];
          next[slot.id] = nextPhotoIndex(
            prev[slot.id],
            heroPhotos.length,
            prev.filter((_, i) => i !== slot.id),
          );
          return next;
        });
      }, slot.interval),
    );
    return () => timers.forEach((t) => window.clearInterval(t));
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 opacity-45">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroPhotos[indices[0]]}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={heroPhotos[indices[0]]}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* soft wash so collage stays sweet, text readable at bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(255,240,245,0.35)] via-[rgba(255,236,242,0.45)] to-[rgba(255,244,246,0.92)]" />

      {slots.map((slot) => {
        const src = heroPhotos[indices[slot.id]];
        return (
          <motion.div
            key={slot.id}
            className="absolute"
            style={{
              left: slot.left,
              top: slot.top,
              width: slot.w,
              maxWidth: slot.max,
              zIndex: slot.z,
            }}
            initial={{
              opacity: 0,
              y: 20,
              rotate: slot.rotate - 5,
              scale: 0.92,
            }}
            animate={{
              opacity: 1,
              y: [0, -6 - (slot.id % 3), 0],
              rotate: [slot.rotate, slot.rotate + 1.8, slot.rotate],
              scale: 1,
            }}
            transition={{
              opacity: { duration: 0.9, delay: slot.id * 0.05 },
              scale: { duration: 0.9, delay: slot.id * 0.05 },
              y: {
                duration: 6.5 + (slot.id % 4),
                repeat: Infinity,
                ease: "easeInOut",
              },
              rotate: {
                duration: 7.5 + (slot.id % 5),
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <div className="photo-frame relative aspect-[3/4] bg-white p-1 shadow-[0_14px_40px_rgba(224,90,116,0.2)] sm:p-1.5">
              <div className="relative h-full w-full overflow-hidden rounded-[0.7rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, scale: 1.05, filter: "blur(5px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, filter: "blur(3px)" }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="200px"
                      className="object-cover"
                      priority={slot.id < 4}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
