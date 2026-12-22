import { AbsoluteFill } from "remotion";
import { colors, easeInOut, progress, T, useTick } from "../theme";

const CELL = 80;

/** One grid for the whole video. It slides at every transition, as if the camera moved on to the next place. */
export const Background = () => {
  const tick = useTick();
  const moves = [T.price, T.title, T.a, T.b, T.dates, T.team, T.prizes, T.cta];
  // Whole cells in total, so the loop does not jump.
  const x = -moves.reduce((sum, at) => sum + progress(tick, at, at + 48, easeInOut) * CELL * 3, 0);
  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg }}>
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: `${CELL}px ${CELL}px`,
          backgroundPosition: `${x}px 0`,
        }}
      />
      <AbsoluteFill style={{ background: `radial-gradient(65% 75% at 50% 48%, transparent 0%, ${colors.bg} 100%)` }} />
    </AbsoluteFill>
  );
};
