"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  isSoundEnabled,
  playTabTick,
  setSoundEnabled,
  subscribeSoundChange,
} from "@/lib/sound";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(isSoundEnabled());
    setMounted(true);
    return subscribeSoundChange(setEnabled);
  }, []);

  if (!mounted) return null;

  const handleToggle = () => {
    const next = !enabled;
    setSoundEnabled(next);
    if (next) {
      playTabTick();
    }
  };

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.88 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      onClick={handleToggle}
      data-no-global-sound="true"
      aria-label={enabled ? "Mute sound effects" : "Enable sound effects"}
      title={enabled ? "Sound effects: On" : "Sound effects: Muted"}
      className="relative flex items-center justify-center p-2.5 min-h-11 min-w-11 rounded-lg hover:bg-muted transition-colors"
    >
      <div className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
        {[0.55, 1, 0.7].map((heightRatio, idx) => (
          <motion.span
            key={idx}
            animate={
              enabled
                ? {
                    scaleY: [heightRatio, 0.35, heightRatio * 0.95, heightRatio],
                  }
                : { scaleY: 0.25 }
            }
            transition={
              enabled
                ? {
                    duration: 1.1 + idx * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.15,
                  }
                : { duration: 0.2 }
            }
            style={{ originY: 1 }}
            className={`w-[2px] h-full rounded-full transition-colors ${
              enabled ? "bg-primary" : "bg-muted-foreground/50"
            }`}
          />
        ))}
      </div>
      {!enabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute h-[1.5px] w-4 rotate-45 rounded-full bg-muted-foreground"
        />
      )}
    </motion.button>
  );
}
