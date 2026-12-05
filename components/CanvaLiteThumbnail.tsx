"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Image01Icon,
  Layers01Icon,
  ShapesIcon,
  SparklesIcon,
  Sun01Icon,
  TextIcon,
} from "@hugeicons/core-free-icons";

const CONTENT_TYPES = [
  {
    label: "Elements",
    icon: ShapesIcon,
    bg: "#EEF2FF",
    border: "#E0E7FF",
    color: "#4F46E5",
    darkBg: "#171C28",
    darkBorder: "#2B3347",
  },
  {
    label: "Fonts",
    icon: TextIcon,
    bg: "#FDF2F8",
    border: "#FCE7F3",
    color: "#DB2777",
    darkBg: "#171C28",
    darkBorder: "#2B3347",
  },
  {
    label: "Images",
    icon: Image01Icon,
    bg: "#EFF6FF",
    border: "#DBEAFE",
    color: "#2563EB",
    darkBg: "#171C28",
    darkBorder: "#2B3347",
  },
  {
    label: "Stickers",
    icon: SparklesIcon,
    bg: "#FFF7ED",
    border: "#FFEDD5",
    color: "#EA580C",
    darkBg: "#171C28",
    darkBorder: "#2B3347",
  },
];

const FONT_CARDS = [
  { label: "Classic", style: "font-sans font-bold" },
  { label: "Editorial", style: "font-serif italic font-semibold" },
  { label: "Display", style: "font-sans font-black tracking-tight" },
];

const AURA_CARDS = [
  {
    label: "Sunset Aura",
    tag: "Aura",
    gradient: "linear-gradient(135deg, #FDE68A 0%, #F9A8D4 100%)",
    glow: "rgba(249, 115, 22, 0.35)",
  },
  {
    label: "Cyber Dusk",
    tag: "Aura",
    gradient: "linear-gradient(135deg, #4C1D95 0%, #DB2777 100%)",
    glow: "rgba(56, 189, 248, 0.35)",
  },
  {
    label: "Matcha",
    tag: "Aura",
    gradient: "linear-gradient(180deg, #ECFDF5 0%, #A7F3D0 100%)",
    glow: "rgba(16, 185, 129, 0.25)",
  },
];

const POPULAR_CATEGORIES = [
  {
    label: "Facebook",
    badge: "f",
    gradient: "linear-gradient(135deg, #1877F2 0%, #0D5BD9 100%)",
  },
  {
    label: "Youtube",
    badge: "▶",
    gradient: "linear-gradient(135deg, #FF0000 0%, #DC2626 100%)",
  },
  {
    label: "Instagram",
    badge: "◎",
    gradient: "linear-gradient(135deg, #F58529 0%, #DD2A7B 100%)",
  },
];

/**
 * Custom coded thumbnail mirroring the CanvaLite Expo home page (DiscoverScreen).
 */
export function CanvaLiteThumbnail() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-48 sm:h-56 md:h-full w-full items-center justify-center overflow-hidden bg-linear-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#FDF2F8] dark:from-[#0B0D12] dark:via-[#111520] dark:to-[#181226] p-3 select-none"
    >
      {/* Subtle decorative aura */}
      <div className="pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full bg-[#4F46E5]/15 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[#DB2777]/15 blur-2xl" />

      {/* Mobile app frame mirroring DiscoverScreen.tsx */}
      <div className="relative w-full max-w-[260px] rounded-[22px] border border-black/10 dark:border-[#272E3F] bg-[#F8F9FA] dark:bg-[#0B0D12] shadow-xl overflow-hidden transition-transform duration-500 ease-out group-hover/card:scale-[1.03]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-[#0F1219] border-b border-gray-100 dark:border-[#1E2433]">
          <div className="flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 36 36" fill="none">
              <rect width="36" height="36" rx="9" fill="#4F46E5" />
              <path
                d="M23.5 12.6 C21.8 11 19.6 10.2 17 10.2 C12.4 10.2 9.2 13.6 9.2 18 C9.2 22.4 12.4 25.8 17 25.8 C19.6 25.8 21.8 25 23.5 23.4"
                stroke="#FFFFFF"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[11px] font-bold tracking-tight text-gray-900 dark:text-slate-100">
              CanvaLite
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gray-100 dark:bg-[#1C2230] text-gray-600 dark:text-slate-300">
              <HugeiconsIcon icon={Sun01Icon} size={9} />
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-full bg-gray-900 dark:bg-slate-100 px-1.5 py-0.5 text-[8px] font-bold text-white dark:text-slate-900">
              <HugeiconsIcon icon={Add01Icon} size={8} />
              Create
            </span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gray-100 dark:bg-[#1C2230] border border-gray-200 dark:border-[#272E3F] text-gray-700 dark:text-slate-200">
              <HugeiconsIcon icon={Layers01Icon} size={9} />
            </span>
          </div>
        </div>

        {/* Scrollable Discover body preview */}
        <div className="space-y-2.5 p-2.5">
          {/* Content Type Row */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] font-bold text-gray-900 dark:text-slate-100">
                Content Type
              </span>
              <span className="text-[8px] font-semibold text-indigo-600 dark:text-cyan-400">
                View All
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {CONTENT_TYPES.map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-[10px] border dark:hidden"
                    style={{
                      backgroundColor: item.bg,
                      borderColor: item.border,
                    }}
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={13}
                      style={{ color: item.color }}
                    />
                  </div>
                  <div
                    className="hidden h-8 w-8 items-center justify-center rounded-[10px] border dark:flex"
                    style={{
                      backgroundColor: item.darkBg,
                      borderColor: item.darkBorder,
                    }}
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={13}
                      style={{ color: item.color }}
                    />
                  </div>
                  <span className="mt-0.5 text-[7px] font-semibold text-gray-800 dark:text-slate-200">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Font Families */}
          <div>
            <span className="block text-[9px] font-bold text-gray-900 dark:text-slate-100 mb-1">
              Font Families
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {FONT_CARDS.map((font) => (
                <div
                  key={font.label}
                  className="flex flex-col items-center justify-center rounded-lg border border-slate-200 dark:border-[#272E3F] bg-white dark:bg-[#141821] py-1.5"
                >
                  <span
                    className={`text-[12px] leading-none text-gray-900 dark:text-slate-100 ${font.style}`}
                  >
                    Aa
                  </span>
                  <span className="mt-0.5 text-[7px] font-semibold text-slate-500 dark:text-slate-400">
                    {font.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Creative Backgrounds */}
          <div>
            <span className="block text-[9px] font-bold text-gray-900 dark:text-slate-100 mb-1">
              Creative Backgrounds
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {AURA_CARDS.map((card) => (
                <div key={card.label} className="space-y-0.5">
                  <div
                    className="relative h-12 rounded-lg overflow-hidden border border-black/10 dark:border-[#272E3F]"
                    style={{ background: card.gradient }}
                  >
                    <div
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                      style={{ backgroundColor: card.glow }}
                    />
                    <span className="absolute left-1 bottom-1 rounded-full bg-gray-900/75 px-1.5 py-px text-[6px] font-bold text-white">
                      {card.tag}
                    </span>
                  </div>
                  <span className="block truncate text-[7px] font-bold text-gray-800 dark:text-slate-200">
                    {card.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Popular Categories */}
          <div className="grid grid-cols-3 gap-1.5 pt-0.5">
            {POPULAR_CATEGORIES.map((cat) => (
              <div key={cat.label} className="flex flex-col items-center gap-0.5">
                <div
                  className="flex h-7 w-full items-center justify-center rounded-lg text-[10px] font-bold text-white"
                  style={{ background: cat.gradient }}
                >
                  {cat.badge}
                </div>
                <span className="text-[7px] font-semibold text-gray-800 dark:text-slate-200">
                  {cat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
