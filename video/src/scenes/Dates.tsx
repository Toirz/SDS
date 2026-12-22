import { AbsoluteFill } from "remotion";
import { heading, Reveal } from "../components/Text";
import { camera, headAt, stops } from "../formations";
import { colors, progress, shortDate, T, useTick, window01 } from "../theme";

export const Dates = () => {
  const tick = useTick();
  const { zoom, x, y } = camera(tick);
  const head = headAt(tick);
  const glow = window01(tick, T.dates + 24, T.team - 4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 200, ...heading(96) }}><Reveal from={T.dates + 12} to={T.team}>Mark your calendar.</Reveal></div>
      {/* Same camera as the dots, so the labels stay attached to the line. */}
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${x}px, ${y}px) scale(${zoom})` }}>
        <div style={{ position: "absolute", left: head.x - 60, top: head.y - 60, width: 120, height: 120, borderRadius: 60, background: `radial-gradient(circle, ${colors.yellow}, transparent 65%)`, opacity: glow * 0.55 }} />
        {stops.map((stop, i) => {
          const pop = progress(head.x, stop.x - 70, stop.x + 4) * window01(tick, T.dates + 30, T.team - 4 + i * 1.5);
          return (
            <div key={stop.label} style={{ position: "absolute", left: stop.x - 120, top: stop.y + 38, width: 240, textAlign: "center", opacity: pop, transform: `translateY(${(1 - pop) * 26}px)` }}>
              <div style={{ fontSize: 56, fontWeight: 720, letterSpacing: "-0.04em", color: colors.yellow }}>{shortDate(stop.date)}</div>
              <div style={{ marginTop: 6, fontSize: 33, fontWeight: 600, lineHeight: 1.22, letterSpacing: "-0.015em", textWrap: "balance" }}>{stop.label}</div>
              <div style={{ marginTop: 8, fontSize: 28, color: colors.muted }}>{stop.note}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
