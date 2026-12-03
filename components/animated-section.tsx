"use client";

import { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "fade";
}

const getInitialOffset = (direction: AnimatedSectionProps["direction"]) => {
  switch (direction) {
    case "up":
      return { y: 18, x: 0 };
    case "down":
      return { y: -18, x: 0 };
    case "left":
      return { x: 20, y: 0 };
    case "right":
      return { x: -20, y: 0 };
    case "fade":
    default:
      return { x: 0, y: 0 };
  }
};

export function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const offset = getInitialOffset(direction);

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min(delay, 300) / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}