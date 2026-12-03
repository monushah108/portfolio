"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const heroEase = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b bg-linear-to-br from-primary/10 via-background to-background">
      {/* Subtle ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.35, 0.6, 0.35],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none -top-16 -left-16 absolute h-52 w-52 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative flex flex-col gap-4 sm:gap-5 px-4 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: heroEase }}
            className="flex items-center gap-3.5 sm:gap-4"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: -2 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="relative shrink-0"
            >
              <Image
                src="/profile.jpg"
                alt="Portrait of monu"
                width={64}
                height={64}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full aspect-square object-top object-cover ring-2 ring-border/50"
                priority
                sizes="(min-width: 640px) 64px, 56px"
              />
              <span
                title="Building & open to opportunities"
                className="absolute bottom-0 right-0 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-background ring-2 ring-background"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
            </motion.div>

            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight truncate">
                monu shah
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base font-medium">
                Self-Taught Developer
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: heroEase }}
            className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto shrink-0"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              href="/resume.pdf"
              download
              className="flex-1 sm:flex-initial px-4 py-2.5 min-h-[44px] inline-flex items-center justify-center bg-primary/10 text-primary text-xs sm:text-sm font-medium rounded-md hover:bg-primary/20 transition-colors"
            >
              Resume
            </motion.a>

            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="flex-1 sm:flex-initial"
            >
              <Link
                href="#contact"
                className="w-full px-4 py-2.5 min-h-[44px] inline-flex items-center justify-center bg-primary/10 text-primary text-xs sm:text-sm font-medium rounded-md hover:bg-primary/20 transition-colors"
              >
                Let&apos;s Connect
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: heroEase }}
          className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl"
        >
          Full-stack developer building modern web applications, AI-powered tools, and real-time systems. Passionate about clean code, open source, and performant web architecture.
        </motion.p>
      </div>
    </section>
  );
}
