"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { playClickSound } from "@/lib/sound";

type SparkBurst = {
  id: number;
  x: number;
  y: number;
};

const SPARK_COUNT = 8;
const SPARK_ANGLES = Array.from(
  { length: SPARK_COUNT },
  (_, index) => (index * 360) / SPARK_COUNT,
);

/**
 * Global pointer click ripple and radial spark effect.
 */
export function ClickSpark() {
  const prefersReducedMotion = useReducedMotion();
  const [bursts, setBursts] = useState<SparkBurst[]>([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      if (event.clientX === 0 && event.clientY === 0) return;

      const target = event.target as HTMLElement | null;
      if (!target?.closest("[data-no-global-sound='true']")) {
        playClickSound();
      }

      if (prefersReducedMotion) return;

      const id = ++nextIdRef.current;
      setBursts((prev) => [
        ...prev.slice(-5),
        { id, x: event.clientX, y: event.clientY },
      ]);

      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((burst) => burst.id !== id));
      }, 480);
      timersRef.current.push(timer);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="absolute"
          >
            {/* Expanding accent ring */}
            <motion.span
              initial={{ scale: 0.25, opacity: 0.7 }}
              animate={{ scale: 2.1, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ left: -14, top: -14 }}
              className="absolute block h-7 w-7 rounded-full border border-primary/70"
            />

            {/* Radial micro-sparks */}
            {SPARK_ANGLES.map((angle) => {
              const radians = (angle * Math.PI) / 180;
              const distance = 20;
              const tx = Math.cos(radians) * distance;
              const ty = Math.sin(radians) * distance;

              return (
                <motion.span
                  key={angle}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 0.9, rotate: angle }}
                  animate={{ x: tx, y: ty, scale: 0.2, opacity: 0, rotate: angle }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -left-1 -top-px block h-0.5 w-2 rounded-full bg-primary"
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
