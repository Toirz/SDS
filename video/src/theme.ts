import { Easing, interpolate, useCurrentFrame } from "remotion";

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

/** The whole video is timed in ticks of 1/30 s, whatever the frame rate. */
export const useTick = () => (useCurrentFrame() * 30) / FPS;
export const TICKS = 1290;

/** Tick at which the dots start flowing into each formation. The last one returns to the opening noise, so the loop is seamless. */
export const T = { price: 58, title: 176, a: 300, b: 492, dates: 700, team: 892, prizes: 1010, cta: 1148, loop: 1252 };

// Mirrors the site's dark theme tokens in src/app/globals.css.
export const colors = {
  bg: "#0a0d14",
  surface: "#141a26",
  text: "#ffffff",
  muted: "#a3a9b5",
  dim: "#4a5367",
  yellow: "#ffdf57",
  green: "#4dab9a", // Category A on the website
  orange: "#ffa344", // Category B on the website
  red: "#ff7369",
  ink: "#111111",
};

export const fontFamily = `Inter, "Segoe UI", Helvetica, Arial, sans-serif`;

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const easeFlow = Easing.bezier(0.6, 0, 0.12, 1);

export function progress(tick: number, start: number, end: number, easing: (t: number) => number = easeOut) {
  return interpolate(tick, [start, end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
}
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** 0 → 1 → 0: grows in at `start`, leaves at `end`. */
export const window01 = (tick: number, start: number, end: number, inFor = 16, outFor = 10) =>
  progress(tick, start, start + inFor) * (1 - progress(tick, end, end + outFor, easeInOut));

export function shortDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
