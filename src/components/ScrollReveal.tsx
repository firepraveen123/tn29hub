"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import type { ReactNode } from "react";

type Direction = "top" | "bottom" | "left" | "right" | "scale";

const variants: Record<Direction, { initial: TargetAndTransition; animate: TargetAndTransition }> = {
  top: { initial: { opacity: 0, y: -32 }, animate: { opacity: 1, y: 0 } },
  bottom: { initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 } },
  left: { initial: { opacity: 0, x: -36 }, animate: { opacity: 1, x: 0 } },
  right: { initial: { opacity: 0, x: 36 }, animate: { opacity: 1, x: 0 } },
  scale: { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 } },
};

export default function ScrollReveal({
  children,
  direction = "bottom",
  delay = 0,
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
}) {
  const v = variants[direction];
  return (
    <motion.div
      initial={v.initial}
      whileInView={v.animate}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

