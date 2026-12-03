"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Github01Icon,
  Linkedin01Icon,
  NewTwitterIcon,
  Email,
  TelegramIcon,
} from "@hugeicons/core-free-icons";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { playSuccessChime } from "@/lib/sound";

const emailUser = "m7shah007";
const emailDomain = "gmail.com";
const emailAddress = `${emailUser}@${emailDomain}`;

const contactItems = [
  {
    icon: Email,
    label: "Email",
    value: `${emailUser} [at] ${emailDomain}`,
    copyValue: emailAddress,
    href: `mailto:${emailAddress}`,
    size: "large",
    gradient: "from-blue-500/5 to-cyan-500/5",
  },
  {
    icon: Github01Icon,
    label: "GitHub",
    value: "monushah108",
    href: "https://github.com/monushah108",
    size: "small",
    gradient: "from-gray-500/5 to-slate-500/5",
  },
  {
    icon: Linkedin01Icon,
    label: "LinkedIn",
    value: "monushah",
    href: "https://www.linkedin.com/in/monushah",
    size: "small",
    gradient: "from-blue-600/5 to-blue-800/5",
  },
  {
    icon: NewTwitterIcon,
    label: "X (Twitter)",
    value: "@monushah108",
    href: "https://x.com/monushah108",
    size: "small",
    gradient: "from-gray-500/5 to-gray-600/5",
  },
  {
    icon: TelegramIcon,
    label: "Telegram",
    value: "@monushah108",
    href: "https://t.me/monushah108",
    size: "small",
    gradient: "from-blue-500/5 to-blue-600/5",
  },
];

export default function ContactSection() {
  return (
    <section id="contact">
      <div className="mx-auto h-full max-w-5xl border-x">
        <div className="flex grow flex-col justify-center border-b bg-linear-to-br from-muted/40 via-background to-muted/20 px-4 py-10 sm:py-14 md:py-16 md:items-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Let&apos;s Connect</h2>
          <p className="mt-1 mb-2 text-sm sm:text-base text-muted-foreground">
            Reach out through email or find me on social media
          </p>
        </div>

        <BorderSeparator />

        <div className="grid md:grid-cols-3">
          {contactItems.map((contact, index) => {
            const isLarge = contact.size === "large";
            const isMiddle = contact.label === "X (Twitter)";
            const isRow1 = index < 2;
            const isRightEdge = index === 1 || index === 4;

            return (
              <Box
                key={contact.label}
                index={index}
                icon={contact.icon}
                title={contact.label}
                value={contact.value}
                copyValue={contact.copyValue}
                href={contact.href}
                hoverClassName={
                  isMiddle ? "hover:bg-secondary/5" : "hover:bg-secondary/10"
                }
                description={
                  contact.label === "Email"
                    ? "I respond to all emails within 24 hours."
                    : contact.label === "GitHub"
                      ? "See my latest work and contributions."
                      : contact.label === "LinkedIn"
                        ? "Connect with me professionally."
                        : contact.label === "X (Twitter)"
                          ? "Follow updates and short thoughts."
                          : "Reach out quickly for a chat."
                }
                className={cn(
                  isLarge ? "md:col-span-2" : "md:col-span-1",
                  index === 1 ? "md:col-start-3" : "",
                  // Mobile borders
                  index === contactItems.length - 1 ? "border-b-0" : "border-b",
                  // Desktop/tablet borders
                  isRow1 ? "md:border-b" : "md:border-b-0",
                  isRightEdge ? "md:border-r-0" : "md:border-r",
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BorderSeparator({ className }: React.ComponentProps<"div">) {
  return (
    <div className={cn("relative inset-x-0 h-px w-full border-b", className)} />
  );
}

type ContactBox = React.ComponentProps<"div"> & {
  index: number;
  icon: typeof Email;
  title: string;
  description: string;
  value: string;
  copyValue?: string;
  href: string;
  hoverClassName?: string;
};

function Box({
  index,
  title,
  description,
  value,
  copyValue,
  href,
  hoverClassName,
  className,
  icon: Icon,
}: ContactBox) {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number } | null>(
    null,
  );
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyValue) return;
    try {
      await navigator.clipboard.writeText(copyValue);
      playSuccessChime();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const sharedMotionProps = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.38,
      delay: Math.min(index * 0.06, 0.24),
      ease: [0.22, 1, 0.36, 1] as const,
    },
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    onMouseLeave: () => setSpotlight(null),
  };

  const innerContent = (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight ? 1 : 0,
          background: spotlight
            ? `radial-gradient(220px circle at ${spotlight.x}px ${spotlight.y}px, color-mix(in oklab, var(--primary) 12%, transparent), transparent 75%)`
            : undefined,
        }}
      />

      <div className="pointer-events-none absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 opacity-[0.08] transition-opacity duration-300 group-hover:opacity-[0.14]">
        <HugeiconsIcon
          icon={Icon}
          size={60}
          className="transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1"
        />
      </div>

      <div className="relative flex items-center justify-between gap-x-3 border-b bg-secondary/50 p-3.5 sm:p-4 dark:bg-secondary/20">
        <div className="flex items-center gap-x-3">
          <HugeiconsIcon
            icon={Icon}
            size={18}
            className="text-muted-foreground shrink-0 transition-colors duration-200 group-hover:text-primary"
          />
          <h4 className="font-heading font-medium text-base sm:text-lg tracking-wider">
            {title}
          </h4>
        </div>
        {copyValue && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handleCopy}
            data-no-global-sound="true"
            className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.14 }}
                className={copied ? "text-primary" : undefined}
              >
                {copied ? "Copied!" : "Copy"}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        )}
      </div>
      <div className="relative flex items-center gap-x-2 p-3.5 sm:p-4 py-6 sm:py-8 md:py-10">
        {copyValue ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium font-mono text-xs sm:text-sm tracking-wide break-all xs:break-normal transition-all duration-200 hover:text-primary group-hover:translate-x-0.5"
          >
            {value}
          </a>
        ) : (
          <span className="font-medium font-mono text-xs sm:text-sm tracking-wide break-all xs:break-normal transition-transform duration-200 group-hover:translate-x-0.5">
            {value}
          </span>
        )}
      </div>
      <div className="relative border-t p-3.5 sm:p-4">
        <p className="text-muted-foreground text-xs sm:text-sm">{description}</p>
      </div>
    </>
  );

  if (copyValue) {
    return (
      <motion.div
        {...sharedMotionProps}
        className={cn(
          "group relative flex h-full flex-col justify-between overflow-hidden transition-colors border-border/60",
          hoverClassName,
          className,
        )}
      >
        {innerContent}
      </motion.div>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileTap={{ scale: 0.985 }}
      {...sharedMotionProps}
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden transition-colors border-border/60",
        hoverClassName,
        className,
      )}
    >
      {innerContent}
    </motion.a>
  );
}
