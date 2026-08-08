"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Beat } from "@/lib/story";
import { SoftSection } from "./SoftSection";
import { Typewriter } from "./Typewriter";

const ease = [0.22, 1, 0.36, 1] as const;

function PhotoFrame({ src, priority }: { src: string; priority?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.95, ease }}
      className="memory-frame relative aspect-[4/3] w-full overflow-hidden"
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        priority={priority}
      />
    </motion.div>
  );
}

function NoteCard({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, ease }}
      className="memory-note relative w-full"
    >
      <span className="memory-clip" aria-hidden />
      <Typewriter
        text={text}
        speed={18}
        startDelay={150}
        inView
        className="font-note relative z-[1] text-[1.15rem] leading-relaxed text-[#3a2a24] sm:text-[1.35rem] sm:leading-[1.55]"
      />
    </motion.div>
  );
}

function PairBeat({
  beat,
  index,
}: {
  beat: Extract<Beat, { kind: "pair" }>;
  index: number;
}) {
  const photoLeft = index % 2 === 0;

  return (
    <SoftSection className="relative px-4 py-5 sm:px-8 sm:py-7">
      <div
        className={`mx-auto grid max-w-4xl grid-cols-1 items-center gap-4 sm:grid-cols-2 sm:gap-6 ${
          photoLeft ? "" : "sm:[&>*:first-child]:order-2"
        }`}
      >
        <PhotoFrame src={beat.image} priority={index < 2} />
        <NoteCard text={beat.text} />
      </div>
    </SoftSection>
  );
}

function VideoBeat({ beat }: { beat: Extract<Beat, { kind: "video" }> }) {
  return (
    <SoftSection className="relative px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-md">
        {beat.label ? (
          <p className="mb-4 text-center text-xs tracking-[0.28em] text-[var(--rose)] uppercase">
            {beat.label}
          </p>
        ) : null}
        <div className="memory-frame relative aspect-[3/4] overflow-hidden bg-[var(--blush)]">
          <video
            src={beat.src}
            className="h-full w-full object-cover"
            controls
            playsInline
            preload="metadata"
          />
        </div>
      </div>
    </SoftSection>
  );
}

function QuoteBeat({ beat }: { beat: Extract<Beat, { kind: "quote" }> }) {
  return (
    <SoftSection className="relative flex min-h-[40svh] items-center justify-center px-6 py-20">
      <Typewriter
        text={beat.text}
        speed={70}
        startDelay={200}
        className="relative font-display text-4xl text-[var(--rose)] sm:text-6xl"
      />
    </SoftSection>
  );
}

export function StoryBeats({ beats }: { beats: Beat[] }) {
  return (
    <div id="hikaye" className="relative z-10">
      <div className="soft-bridge" aria-hidden />
      {beats.map((beat, index) => {
        const key = `${beat.kind}-${index}`;
        switch (beat.kind) {
          case "pair":
            return <PairBeat key={key} beat={beat} index={index} />;
          case "video":
            return <VideoBeat key={key} beat={beat} />;
          case "quote":
            return <QuoteBeat key={key} beat={beat} />;
        }
      })}
    </div>
  );
}
