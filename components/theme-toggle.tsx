"use client";

import { MoonIcon, SunIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { playThemeToggleSound } from "@/lib/sound";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.88, rotate: 12 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      onClick={() => {
        const nextIsDark = !isDark;
        playThemeToggleSound(nextIsDark);
        setTheme(nextIsDark ? "light" : "dark");
      }}
      data-no-global-sound="true"
      className="flex items-center justify-center p-2.5 min-h-11 min-w-11 rounded-lg hover:bg-muted transition-colors"
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ scale: 0.6, rotate: -60, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          exit={{ scale: 0.6, rotate: 60, opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex"
        >
          <HugeiconsIcon icon={isDark ? SunIcon : MoonIcon} size={16} />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
