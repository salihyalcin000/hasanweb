"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { tales } from "@/lib/tales";
import { Nav } from "./Nav";
import { RomanticDecor } from "./RomanticDecor";
import { SoftSection } from "./SoftSection";
import { TalePlayer } from "./TalePlayer";

const ease = [0.22, 1, 0.36, 1] as const;

export function Masallar() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <main className="relative min-h-full">
      <div className="grain" aria-hidden />
      <Nav active="masallar" />

      <section className="relative overflow-hidden px-6 pb-16 pt-32 sm:px-10 sm:pb-20 sm:pt-36">
        <div className="tales-sky absolute inset-0" aria-hidden />
        <div className="moon-glow absolute -right-16 top-10 h-56 w-56 rounded-full sm:right-10 sm:h-72 sm:w-72" aria-hidden />
        <RomanticDecor variant="hero" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease }}
            className="text-xs tracking-[0.28em] text-[var(--rose)] uppercase"
          >
            Elif için
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.15, delay: 0.12, ease }}
            className="mt-4 font-display text-5xl tracking-tight text-[var(--ink)] sm:text-7xl"
          >
            Masallar
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.28, ease }}
            className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)] sm:text-lg"
          >
            Sana özel sesli hikâyeler. Birini seç, kulaklığını tak, dinle.
          </motion.p>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-24 sm:px-10">
        <div className="mx-auto max-w-3xl">
          {tales.map((tale, index) => (
            <SoftSection key={tale.id}>
              {index > 0 ? <div className="soft-line" /> : null}
              <TalePlayer
                tale={tale}
                index={index}
                activeId={activeId}
                onPlay={setActiveId}
              />
            </SoftSection>
          ))}
        </div>
      </section>
    </main>
  );
}
