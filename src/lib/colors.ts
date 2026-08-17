/**
 * Accent tint background + `text-dark` foreground. `--color-dark` flips with the
 * theme, so a single pair stays legible in both modes (the old `-deep` accent
 * text on a light tint measured 1.6–2.6:1 in light mode).
 */
export const TAG_COLORS: Record<string, string> = {
  mint: "bg-mint/25 text-dark",
  lavender: "bg-lavender/25 text-dark",
  sunbeam: "bg-sunbeam/30 text-dark",
  coral: "bg-coral/25 text-dark",
  sky: "bg-sky/25 text-dark",
};

/** Fake-browser traffic lights — the same triad on every card. */
export const TRAFFIC_LIGHTS = ["bg-coral", "bg-sunbeam", "bg-mint"] as const;

export const COLOR_BAR: Record<string, string> = {
  mint: "bg-mint",
  lavender: "bg-lavender",
  sunbeam: "bg-sunbeam",
  coral: "bg-coral",
  sky: "bg-sky",
};
