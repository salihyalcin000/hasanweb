"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Scroll boyunca yumuşak fade + hafif yükselme — sert kesme yok */
export function SoftSection({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.14, 0.82, 1],
    [0, 1, 1, 0.72],
  );
  const y = useTransform(scrollYProgress, [0, 0.16, 0.86, 1], [36, 0, 0, -12]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.16, 0.86, 1],
    [0.99, 1, 1, 0.995],
  );

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
