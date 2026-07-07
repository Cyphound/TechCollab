import type { AccentColor, Stage } from "./data";

/** Background + text pairings for each accent, tuned for the pastel palette. */
export const ACCENT_BG: Record<AccentColor, string> = {
  violet: "bg-violet text-white",
  mint: "bg-mint text-ink",
  peach: "bg-peach text-ink",
  blush: "bg-blush text-white",
  sky: "bg-sky text-ink",
  sun: "bg-sun text-ink",
};

/** Soft tinted chip look (translucent) for each accent. */
export const ACCENT_SOFT: Record<AccentColor, string> = {
  violet: "bg-violet/15 text-violet-deep",
  mint: "bg-mint/25 text-emerald-700",
  peach: "bg-peach/30 text-orange-700",
  blush: "bg-blush/20 text-pink-700",
  sky: "bg-sky/25 text-sky-800",
  sun: "bg-sun/30 text-amber-700",
};

/** A subtle solid halo behind icons/avatars. */
export const ACCENT_RING: Record<AccentColor, string> = {
  violet: "bg-violet",
  mint: "bg-mint",
  peach: "bg-peach",
  blush: "bg-blush",
  sky: "bg-sky",
  sun: "bg-sun",
};

export const STAGE_ACCENT: Record<Stage, AccentColor> = {
  Idea: "sun",
  Prototipo: "peach",
  "En desarrollo": "mint",
};
