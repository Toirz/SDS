import { colors, easeInOut, progress, useTick } from "../theme";

const easeIn = (t: number) => t * t * t;

/** A line that rolls up into view and rolls out at the top, so one line replaces another without a gap. */
export const Reveal = ({ from, to, children, style }: { from: number; to: number; children: React.ReactNode; style?: React.CSSProperties }) => {
  const tick = useTick();
  const y = (1 - progress(tick, from, from + 24)) * 115 - progress(tick, to, to + 11, easeIn) * 115;
  return (
    <div style={style}>
      <div style={{ overflow: "hidden", padding: "0.14em 0.08em", margin: "-0.14em -0.08em" }}>
        <div style={{ transform: `translateY(${y}%)`, opacity: tick < from ? 0 : 1 - progress(tick, to + 3, to + 11, easeInOut) }}>{children}</div>
      </div>
    </div>
  );
};

export const heading = (size: number): React.CSSProperties => ({ fontSize: size, fontWeight: 720, letterSpacing: "-0.045em", lineHeight: 1.04 });

export const Pill = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <span style={{ display: "inline-block", padding: "9px 22px", borderRadius: 999, background: color, color: colors.ink, fontSize: 29, fontWeight: 650, whiteSpace: "nowrap" }}>{children}</span>
);
