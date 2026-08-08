"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Tale } from "@/lib/tales";

type Props = {
  tale: Tale;
  index: number;
  activeId: string | null;
  onPlay: (id: string) => void;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function TalePlayer({ tale, index, activeId, onPlay }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const isActive = activeId === tale.id;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isActive && !audio.paused) {
      audio.pause();
      setPlaying(false);
    }
  }, [isActive]);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    onPlay(tale.id);
    void audio.play().then(() => setPlaying(true));
  }

  function seek(clientX: number, target: HTMLElement) {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = target.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setProgress(ratio * 100);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 1.15,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="tale-item relative py-10"
      style={{ ["--tale-accent" as string]: tale.accent }}
    >
      <audio
        ref={audioRef}
        src={tale.src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (!a.duration) return;
          setProgress((a.currentTime / a.duration) * 100);
        }}
        onEnded={() => {
          setPlaying(false);
          setProgress(0);
        }}
      />

      <div className="flex items-start gap-5 sm:gap-7">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Duraklat" : "Oynat"}
          className="tale-play relative mt-1 flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition active:scale-95 sm:h-16 sm:w-16"
        >
          <span className="absolute inset-0 rounded-full opacity-30 blur-md" style={{ background: tale.accent }} />
          <span
            className="relative flex h-full w-full items-center justify-center rounded-full border border-white/10"
            style={{ background: `linear-gradient(145deg, ${tale.accent}55, ${tale.accent}18)` }}
          >
            {playing ? (
              <span className="flex gap-1">
                <span className="h-4 w-[3px] rounded-full bg-[var(--ink)]" />
                <span className="h-4 w-[3px] rounded-full bg-[var(--ink)]" />
              </span>
            ) : (
              <span className="ml-0.5 h-0 w-0 border-y-[7px] border-l-[12px] border-y-transparent border-l-[var(--ink)]" />
            )}
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <p className="text-xs tracking-[0.22em] text-[var(--muted)] uppercase">
            Masal {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="mt-2 font-display text-2xl leading-snug text-[var(--ink)] sm:text-3xl">
            {tale.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {tale.subtitle}
          </p>

          <div className="mt-6">
            <button
              type="button"
              aria-label="İlerleme"
              className="group relative block h-1.5 w-full overflow-hidden rounded-full bg-white/10"
              onClick={(e) => seek(e.clientX, e.currentTarget)}
            >
              <span
                className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-75"
                style={{
                  width: `${progress}%`,
                  background: tale.accent,
                }}
              />
            </button>
            <div className="mt-2 flex justify-between text-xs tabular-nums text-[var(--muted)]">
              <span>{formatTime((progress / 100) * duration)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
