import { Img, interpolate, staticFile } from "remotion";
import { event } from "../../../src/features/event/config";
import { easeInOut, T, useTick } from "../theme";
import { Reveal } from "./Text";

// Where the cube sits inside the 1080×1080 logo image (fractions of the image size).
const CUBE = { x: 536 / 1080, y: 550 / 1080, edge: 416 / 1080 };
const COS30 = Math.cos(Math.PI / 6);
const inset = 0.012;

// The logo JPG has a white background; clip it to the cube's hexagon silhouette (slightly inset).
const hexagon = [
  [0, -CUBE.edge + inset],
  [CUBE.edge * COS30 - inset, -CUBE.edge / 2 + inset / 2],
  [CUBE.edge * COS30 - inset, CUBE.edge / 2 - inset / 2],
  [0, CUBE.edge - inset],
  [-CUBE.edge * COS30 + inset, CUBE.edge / 2 - inset / 2],
  [-CUBE.edge * COS30 + inset, -CUBE.edge / 2 + inset / 2],
].map(([dx, dy]) => `${((CUBE.x + dx) * 100).toFixed(2)}% ${((CUBE.y + dy) * 100).toFixed(2)}%`).join(", ");

type Pose = { x: number; y: number; size: number };
export const HERO: Pose = { x: 540, y: 540, size: 700 };
const BADGE: Pose = { x: 158, y: 106, size: 110 };

/** Edge length (px) and the three visible faces of the cube for a logo drawn at a pose. */
export function cubeFaces({ x, y, size }: Pose) {
  const s = CUBE.edge * size;
  const c = s * COS30;
  const left = { x: x - c, y: y - s / 2 };
  return {
    edge: s,
    faces: [
      { origin: left, u: { x: c, y: -s / 2 }, v: { x: c, y: s / 2 } }, // top
      { origin: left, u: { x: c, y: s / 2 }, v: { x: 0, y: s } }, // left
      { origin: { x, y }, u: { x: c, y: -s / 2 }, v: { x: 0, y: s } }, // right
    ],
  };
}

const keyframes: [tick: number, pose: Pose, opacity: number][] = [
  [T.title + 42, HERO, 0],
  [T.title + 60, HERO, 1],
  [T.a, HERO, 1],
  [T.a + 34, BADGE, 1],
  [T.cta + 6, BADGE, 1],
  [T.cta + 46, HERO, 1],
  [T.loop - 6, HERO, 1],
  [T.loop + 4, HERO, 0],
];

/** One logo for the whole video: built by the dots, shrinks to a badge, returns for the call to action. */
export const Logo = () => {
  const tick = useTick();
  const pick = (get: (key: (typeof keyframes)[number]) => number) =>
    interpolate(tick, keyframes.map((key) => key[0]), keyframes.map(get), { easing: easeInOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const [x, y, size] = [pick((key) => key[1].x), pick((key) => key[1].y), pick((key) => key[1].size)];
  return (
    <>
      <Img
        src={staticFile("images/sds-logo.jpg")}
        style={{ position: "absolute", left: x - CUBE.x * size, top: y - CUBE.y * size, width: size, height: size, opacity: pick((key) => key[2]), clipPath: `polygon(${hexagon})` }}
      />
      <div style={{ position: "absolute", left: 222, top: 84, fontSize: 34, fontWeight: 600, letterSpacing: "-0.01em" }}>
        <Reveal from={T.a + 24} to={T.cta}>{event.name}</Reveal>
      </div>
    </>
  );
};
