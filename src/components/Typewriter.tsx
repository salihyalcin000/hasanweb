"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  text: string;
  className?: string;
  as?: "p" | "h1" | "h2" | "span";
  speed?: number;
  startDelay?: number;
  cursor?: boolean;
  /** true: viewport'a girince yaz; false: mount'ta yaz */
  inView?: boolean;
};

export function Typewriter({
  text,
  className,
  as: Tag = "p",
  speed = 28,
  startDelay = 0,
  cursor = true,
  inView = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState("");
  const [started, setStarted] = useState(!inView);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [inView]);

  useEffect(() => {
    if (!started) return;

    let intervalId: number | undefined;
    setShown("");
    setDone(false);

    const delayId = window.setTimeout(() => {
      let i = 0;
      intervalId = window.setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          if (intervalId) window.clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(delayId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [started, text, speed, startDelay]);

  return (
    <Tag ref={ref as never} className={`relative block ${className ?? ""}`}>
      <span className="invisible" aria-hidden>
        {text}
      </span>
      <span className="absolute inset-0">
        {shown}
        {cursor && !done ? (
          <span className="type-caret" aria-hidden>
            |
          </span>
        ) : null}
      </span>
    </Tag>
  );
}
