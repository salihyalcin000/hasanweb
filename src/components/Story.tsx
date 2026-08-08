"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { beats } from "@/lib/story";
import { HeroPhotos } from "./HeroPhotos";
import { Nav } from "./Nav";
import { RomanticDecor } from "./RomanticDecor";
import { StoryBeats } from "./StoryBeats";
import { Typewriter } from "./Typewriter";

export function Story() {
  return (
    <main className="relative">
      <div className="grain" aria-hidden />
      <div className="romantic-wash" aria-hidden />
      <Nav active="hikaye" />

      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-16 pt-24 sm:px-10 sm:pb-24">
        <div className="atmosphere absolute inset-0 z-0" aria-hidden />
        <HeroPhotos />
        <RomanticDecor variant="hero" />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-16 top-20 z-[2] h-80 w-80 rounded-full bg-[rgba(255,120,160,0.5)] blur-3xl"
          animate={{ x: [0, 28, 0], y: [0, 18, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-12 bottom-28 z-[2] h-72 w-72 rounded-full bg-[rgba(255,170,130,0.45)] blur-3xl"
          animate={{ x: [0, -22, 0], y: [0, -14, 0], scale: [1, 1.14, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/3 top-1/4 z-[2] h-56 w-56 rounded-full bg-[rgba(255,150,180,0.35)] blur-3xl"
          animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 mx-auto w-full max-w-3xl rounded-[1.5rem] bg-gradient-to-t from-[rgba(255,236,242,0.95)] via-[rgba(255,240,245,0.85)] to-transparent px-1 pb-2 pt-10 sm:px-2">
          <Typewriter
            as="h1"
            text="Elif"
            inView={false}
            speed={140}
            startDelay={200}
            className="relative font-display text-6xl tracking-tight text-[var(--rose)] sm:text-8xl"
          />
          <Typewriter
            text="Senin için yazılmış küçük bir aşk hikâyesi. Acele etme — kalbim burada."
            inView={false}
            speed={26}
            startDelay={900}
            className="relative mt-5 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg"
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 3.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href="#hikaye"
              className="cta-glow inline-flex items-center justify-center rounded-full bg-[var(--rose)] px-7 py-3.5 text-sm font-medium tracking-wide text-white"
            >
              Hikayeye başla
            </a>
            <Link
              href="/masallar"
              className="inline-flex items-center justify-center rounded-full border border-[var(--rose)]/35 bg-white/70 px-7 py-3.5 text-sm font-medium tracking-wide text-[var(--rose)] backdrop-blur-sm transition hover:border-[var(--rose)] hover:bg-white"
            >
              Masalları dinle
            </Link>
          </motion.div>
        </div>

        <motion.div
          aria-hidden
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[var(--muted)]"
          animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          ↓
        </motion.div>
      </section>

      <StoryBeats beats={beats} />

      <footer className="px-6 pb-16 text-center sm:px-10">
        <Link
          href="/masallar"
          className="inline-flex font-display text-xl text-[var(--rose-soft)] transition hover:text-[var(--ink)] sm:text-2xl"
        >
          Sesli masallar da seni bekliyor →
        </Link>
      </footer>
    </main>
  );
}
