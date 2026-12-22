import { interpolateColors, random } from "remotion";
import { event } from "../../src/features/event/config";
import { cubeFaces, HERO } from "./components/Logo";
import { facts } from "./facts";
import { colors, easeFlow, easeInOut, HEIGHT, lerp, progress, T, TICKS, WIDTH } from "./theme";

// The same dots stay on screen for the whole video and flow from one formation to the next.
const GRID = 7;
export const COUNT = 3 * GRID * GRID; // 147: one per cell of the logo's three faces
export type Dot = { x: number; y: number; r: number; color: string; alpha: number };
/** One dot's place in a formation: `x` orders the dots, `at` gives its look at a tick. */
type Seat = { x: number; at: (tick: number) => Dot };

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const gauss = (key: string) => (random(`${key}a`) + random(`${key}b`) + random(`${key}c`) - 1.5) * 1.15;
const still = (x: number, y: number, r: number, color: string, alpha = 1): Seat => ({ x, at: () => ({ x, y, r, color, alpha }) });
const hidden = (x: number, y: number) => still(x, y, 0, colors.yellow, 0);

// ── Noise ────────────────────────────────────────────────────────────────
const noise = range(COUNT).map((i): Seat => {
  const x = 40 + random(`nx${i}`) * (WIDTH - 80);
  const y = 40 + random(`ny${i}`) * (HEIGHT - 80);
  const r = 2 + random(`nr${i}`) ** 2 * 5;
  const phase = random(`np${i}`) * Math.PI * 2;
  const turns = 5 + Math.floor(random(`nt${i}`) * 5); // whole turns, so the last tick meets the first
  const color = random(`nc${i}`) < 0.3 ? colors.muted : colors.yellow;
  return {
    x,
    at: (tick) => {
      const a = phase + (tick / TICKS) * turns * Math.PI * 2;
      return { x: x + Math.sin(a) * 26, y: y + Math.cos(a) * 20, r, color, alpha: 0.6 + 0.35 * Math.sin(a * 2) };
    },
  };
});

// ── Fuel price: an invented series, so it is never shown with numbers ────
export const PRICE = { left: 160, now: 1130, right: 1760 };
export const pricePoints = range(60).map((i) => {
  const v = 0.52 + 0.24 * Math.sin(i / 7.4 + 0.4) + 0.1 * Math.sin(i / 2.9 + 1) + (random(`price${i}`) - 0.5) * 0.08;
  return { x: lerp(PRICE.left, PRICE.now, i / 59), y: 900 - v * 440 };
});
export const nowPoint = pricePoints[59];
const price = range(COUNT).map((i): Seat => {
  if (i < 90) {
    const p = pricePoints[Math.round((i / 89) * 59)];
    return still(p.x + gauss(`px${i}`) * 10, p.y + gauss(`py${i}`) * 46, 4.5, colors.yellow, 0.9);
  }
  // Possible futures fan out from today.
  const t = 0.08 + 0.92 * ((i - 90) / 56);
  return still(lerp(PRICE.now, PRICE.right, t), nowPoint.y + gauss(`fan${i}`) * 330 * t, 4.5, colors.yellow, 0.75 - t * 0.35);
});

// ── Logo cube ────────────────────────────────────────────────────────────
const { faces, edge } = cubeFaces(HERO);
const faceColors = ["#fbbf2c", "#f08c0f", "#f6d920"];
/** The dots hand over to the real logo at `solid` and take over again at `release`. */
const cube = (solid: number, release: number) =>
  faces.flatMap((face, f) =>
    range(GRID * GRID).map((k): Seat => {
      const a = ((k % GRID) + 0.5) / GRID;
      const b = (Math.floor(k / GRID) + 0.5) / GRID;
      const x = face.origin.x + a * face.u.x + b * face.v.x;
      const y = face.origin.y + a * face.u.y + b * face.v.y;
      return { x, at: (tick) => ({ x, y, r: (edge / GRID) * 0.27, color: faceColors[f], alpha: tick > (solid + release) / 2 ? progress(tick, release - 8, release, easeInOut) : 1 - progress(tick, solid, solid + 14, easeInOut) }) };
    }),
  );

// ── Category A: 12 vessels between ports ─────────────────────────────────
export const ports = [[920, 620], [1110, 330], [1290, 760], [1430, 440], [1700, 280], [1650, 700]].map(([x, y]) => ({ x, y }));
export const SHORT_SUPPLY = 5;
const lanes = [[0, 1, -70], [0, 2, 80], [1, 3, -70], [2, 5, 90], [3, 4, -60], [5, 3, 50]];
export function lanePoint(lane: number, t: number) {
  const [from, to, bend] = lanes[lane];
  const [a, c] = [ports[from], ports[to]];
  const b = { x: (a.x + c.x) / 2, y: (a.y + c.y) / 2 + bend };
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * b.x + t * t * c.x,
    y: u * u * a.y + 2 * u * t * b.y + t * t * c.y,
    angle: (Math.atan2(u * (b.y - a.y) + t * (c.y - b.y), u * (b.x - a.x) + t * (c.x - b.x)) * 180) / Math.PI,
  };
}
export const SHIPS = 12;
export const shipAt = (ship: number, tick: number) => lanePoint(ship % 6, (ship < 6 ? 0.08 : 0.52) + ((tick - T.a) / (T.b - T.a)) * 0.34);
export const shipsVisible = (tick: number) => window01Hold(tick, T.a + 40, T.b - 8);
const window01Hold = (tick: number, start: number, end: number) => progress(tick, start, start + 10, easeInOut) * (1 - progress(tick, end, end + 8, easeInOut));
const routeDots = COUNT - ports.length - SHIPS;
const map: Seat[] = [
  ...ports.map((p, i): Seat => ({ x: p.x, at: (tick) => ({ ...p, r: 15, color: i === SHORT_SUPPLY ? interpolateColors(tick, [T.a + 78, T.a + 90], [colors.green, colors.red]) : colors.green, alpha: 1 }) })),
  ...range(SHIPS).map((s): Seat => ({ x: shipAt(s, T.a).x, at: (tick) => ({ ...shipAt(s, tick), r: 9, color: colors.text, alpha: 1 - shipsVisible(tick) }) })),
  ...range(routeDots).map((i): Seat => {
    const perLane = routeDots / lanes.length;
    const p = lanePoint(Math.floor(i / perLane), ((i % perLane) + 0.7) / (perLane + 0.6));
    return still(p.x, p.y, 3.2, colors.green, 0.6);
  }),
];

// ── Category B: a cloud of evidence; each question lights up three dots ──
const clusters = [[1010, 520], [1190, 640], [1330, 470], [1500, 620], [1640, 480], [1740, 640]];
const evidencePlace = [[1055, 560], [1290, 505], [1520, 585], [1180, 600], [1420, 520], [1680, 545]];
export const rounds = [T.b + 40, T.b + 122].map((ask, i) => ({ ask, end: i === 0 ? T.b + 116 : T.dates - 4, evidence: [0, 1, 2].map((k) => ({ x: evidencePlace[i * 3 + k][0], y: evidencePlace[i * 3 + k][1] })) }));
export const evidenceLit = (round: number, k: number, tick: number) => progress(tick, rounds[round].ask + 16 + k * 4, rounds[round].ask + 28 + k * 4) * (1 - progress(tick, rounds[round].end, rounds[round].end + 8, easeInOut));
const cloud: Seat[] = [
  ...rounds.flatMap((round, i) => round.evidence.map((p, k): Seat => ({ x: p.x, at: (tick) => { const lit = evidenceLit(i, k, tick); return { ...p, r: 7 + lit * 13, color: interpolateColors(lit, [0, 1], [colors.orange, colors.yellow]), alpha: 1 }; } }))),
  ...range(COUNT - 6).map((i): Seat => {
    const [cx, cy] = clusters[i % clusters.length];
    const [x, y] = [cx + gauss(`cx${i}`) * 105, cy + gauss(`cy${i}`) * 92];
    const phase = random(`cp${i}`) * 6;
    const r = 3 + random(`cr${i}`) * 4;
    return { x, at: (tick) => ({ x: x + Math.sin(tick / 26 + phase) * 6, y: y + Math.cos(tick / 31 + phase) * 6, r, color: colors.orange, alpha: 0.3 + random(`ca${i}`) * 0.4 }) };
  }),
];

// ── Key dates: a camera rides along the line, then pulls back ────────────
const LINE = { left: 230, right: 1690 };
const lineY = (x: number) => { const t = (x - LINE.left) / (LINE.right - LINE.left); return 640 - t * 120 + Math.sin(t * Math.PI * 2.5) * 34; };
export const stops = facts.stops.map((stop, i) => { const x = lerp(LINE.left, LINE.right, i / (facts.stops.length - 1)); return { ...stop, x, y: lineY(x) }; });
export const headAt = (tick: number) => { const x = lerp(LINE.left, LINE.right, progress(tick, T.dates + 26, T.dates + 118, easeInOut)); return { x, y: lineY(x) }; };
export function camera(tick: number) {
  const out = progress(tick, T.dates + 92, T.dates + 134, easeInOut);
  const head = headAt(tick);
  const zoom = lerp(2, 1, out);
  return { zoom, x: lerp(900, 960, out) - lerp(head.x, 960, out) * zoom, y: lerp(570, 540, out) - lerp(head.y, 540, out) * zoom };
}
const onLine = (x: number, big: boolean): Seat => ({
  x,
  at: (tick) => {
    const { zoom, ...offset } = camera(tick);
    const passed = progress(headAt(tick).x, x - 10, x + 6, (t) => t);
    return { x: x * zoom + offset.x, y: lineY(x) * zoom + offset.y, r: (big ? 11 : 3.4) * zoom, color: interpolateColors(passed, [0, 1], [colors.dim, colors.yellow]), alpha: 1 };
  },
});
const line: Seat[] = range(COUNT).map((i) => { const x = lerp(LINE.left, LINE.right, i / (COUNT - 1)); return onLine(x, stops.some((stop) => Math.abs(stop.x - x) < 5)); });

// ── Team: five people, the last two optional ─────────────────────────────
export const people = range(5).map((i) => 222 + i * 232);
const body = [...range(6).map((k) => [Math.cos((k * Math.PI) / 3) * 26, Math.sin((k * Math.PI) / 3) * 26]), [0, 0], ...[4, 6, 6, 6].flatMap((n, row) => range(n).map((k) => [(k - (n - 1) / 2) * 28, 76 + row * 28]))];
const team: Seat[] = [
  ...people.flatMap((cx, person) => body.map(([dx, dy]) => still(cx + dx, 440 + dy, 11, person === 0 ? colors.yellow : person < 3 ? colors.text : colors.dim, person < 3 ? 1 : 0.8))),
  ...range(COUNT - 5 * body.length).map(() => hidden(people[4], 540)),
];

// ── Prizes: a podium in which every dot is worth the same amount ─────────
const DOT_VALUE = 20;
export const PODIUM = { base: 905, pitch: 38, step: 475, half: 5 }; // `half`: dots per row for one category
const HALF_GAP = 28;
/** 1st in the middle, 2nd on its left, 3rd on its right. */
export const steps = event.prizes.categories[0].awards.map((award, i) => {
  const rows = Number(award.amount) / DOT_VALUE / PODIUM.half;
  return { ...award, rows, x: WIDTH / 2 + [0, -1, 1][i] * PODIUM.step, top: PODIUM.base - rows * PODIUM.pitch };
});
/** Centre of one category's half of a step, relative to the middle of the step. */
export const halfCentre = (category: number) => (category === 0 ? -1 : 1) * ((PODIUM.half * PODIUM.pitch + HALF_GAP) / 2);
const coins = steps.flatMap((step) =>
  [colors.green, colors.orange].flatMap((color, c) =>
    range(step.rows * PODIUM.half).map((k) => still(step.x + halfCentre(c) + ((k % PODIUM.half) - (PODIUM.half - 1) / 2) * PODIUM.pitch, PODIUM.base - (Math.floor(k / PODIUM.half) + 0.5) * PODIUM.pitch, 15, color)),
  ),
);
if (coins.length > COUNT || coins.length * DOT_VALUE !== facts.cash) throw new Error("The prize dots do not add up to the prize total");
const prizes = [...coins, ...range(COUNT - coins.length).map(() => hidden(WIDTH / 2, PODIUM.base))];

// ── Flow ─────────────────────────────────────────────────────────────────
const formations = [
  { from: -100, seats: noise },
  { from: T.price, seats: price },
  { from: T.title, seats: cube(T.title + 48, T.a) },
  { from: T.a, seats: map },
  { from: T.b, seats: cloud },
  { from: T.dates, seats: line },
  { from: T.team, seats: team },
  { from: T.prizes, seats: prizes },
  { from: T.cta, seats: cube(T.cta + 48, T.loop) },
  { from: T.loop, seats: noise },
].map(({ from, seats }) => {
  if (seats.length !== COUNT) throw new Error(`Expected ${COUNT} dots, got ${seats.length}`);
  // Left-most dot goes to left-most seat, so the swarm flows instead of crossing itself.
  return { from, seats: [...seats].sort((a, b) => a.x - b.x) };
});

/** How far dot `i` has travelled into the formation that starts at `from`. */
const travel = (i: number, from: number, tick: number) => {
  const last = from === T.loop;
  const start = from + (random(`d${i}`) * 0.6 + (i / COUNT) * 0.4) * (last ? 8 : 16);
  return progress(tick, start, start + (last ? 29 : 36), easeFlow);
};

/** `lag` rewinds only the flow between formations, not the camera or the drift inside one. */
export function dotAt(i: number, tick: number, lag = 0): Dot {
  let k = formations.length - 1;
  while (formations[k].from > tick) k--;
  const to = formations[k].seats[i].at(tick);
  if (k === 0) return to;
  const p = travel(i, formations[k].from, tick - lag);
  if (p >= 1) return to;
  const from = formations[k - 1].seats[i].at(tick);
  // A shared curl makes the swarm turn together.
  const curl = Math.sin(p * Math.PI) * (0.16 + random(`c${i}`) * 0.12) * (k % 2 ? 1 : -1);
  return {
    x: lerp(from.x, to.x, p) - (to.y - from.y) * curl,
    y: lerp(from.y, to.y, p) + (to.x - from.x) * curl,
    r: lerp(from.r, to.r, p),
    color: interpolateColors(p, [0, 1], [from.color, to.color]),
    alpha: lerp(from.alpha, to.alpha, p),
  };
}

/** Prize money that has landed so far: the counter only shows dots that are in place. */
export const landedCash = (tick: number) => {
  const { seats } = formations.find((formation) => formation.from === T.prizes)!;
  return seats.filter((seat, i) => seat.at(tick).alpha > 0 && travel(i, T.prizes, tick) > 0.95).length * DOT_VALUE;
};
