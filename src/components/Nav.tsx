"use client";

import Link from "next/link";

type Props = {
  active?: "hikaye" | "masallar";
};

export function Nav({ active }: Props) {
  return (
    <nav className="pointer-events-none fixed inset-x-0 top-0 z-40 px-5 pt-4 sm:px-8">
      <div className="pointer-events-auto mx-auto flex max-w-3xl items-center justify-between rounded-full border border-white/70 bg-white/55 px-5 py-3 shadow-[0_8px_30px_rgba(224,122,138,0.12)] backdrop-blur-xl">
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-[var(--rose)] transition-colors duration-500 hover:text-[var(--ink)]"
        >
          Elif
        </Link>
        <div className="flex items-center gap-6 text-sm tracking-wide text-[var(--muted)]">
          <Link
            href="/"
            className={`transition-colors duration-500 ${
              active === "hikaye"
                ? "text-[var(--ink)]"
                : "hover:text-[var(--ink)]"
            }`}
          >
            Hikaye
          </Link>
          <Link
            href="/masallar"
            className={`transition-colors duration-500 ${
              active === "masallar"
                ? "text-[var(--ink)]"
                : "hover:text-[var(--ink)]"
            }`}
          >
            Masallar
          </Link>
        </div>
      </div>
    </nav>
  );
}
