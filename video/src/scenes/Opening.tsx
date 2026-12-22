import { AbsoluteFill } from "remotion";
import { event } from "../../../src/features/event/config";
import { heading, Pill, Reveal } from "../components/Text";
import { nowPoint, PRICE, pricePoints } from "../formations";
import { colors, easeInOut, progress, shortDate, T, useTick, window01 } from "../theme";

const pricePath = pricePoints.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");

export const Opening = () => {
  const tick = useTick();
  const show = window01(tick, T.price + 30, T.title + 2);
  const now = window01(tick, T.price + 62, T.title);
  const [from, to] = [T.title + 40, T.a - 2];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 484, left: 0, right: 0, textAlign: "center", ...heading(100) }}>
        <Reveal from={6} to={T.price + 2}>Every dataset has a story.</Reveal>
      </div>

      <div style={{ position: "absolute", top: 150, left: 160, ...heading(108) }}>
        <Reveal from={T.price + 14} to={T.title}>Buy fuel now,</Reveal>
        <Reveal from={T.price + 20} to={T.title + 2}><span style={{ color: colors.yellow }}>or wait?</span></Reveal>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: show }}>
        <path d={pricePath} fill="none" stroke={colors.text} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - progress(tick, T.price + 32, T.price + 66, easeInOut)} />
        <line x1={PRICE.now} x2={PRICE.now} y1={nowPoint.y - 150 * now} y2={nowPoint.y} stroke={colors.text} strokeWidth={3} opacity={now} />
        <circle cx={PRICE.now} cy={nowPoint.y} r={14 * now} fill={colors.text} />
        <text x={PRICE.now} y={nowPoint.y - 170} textAnchor="middle" fontSize={34} fontWeight={650} fill={colors.text} opacity={now}>Today</text>
        <text x={PRICE.left} y={960} fontSize={32} fill={colors.muted}>Fuel price so far</text>
        <text x={PRICE.right} y={960} textAnchor="end" fontSize={32} fill={colors.muted} opacity={now}>What could happen next</text>
      </svg>

      <div style={{ position: "absolute", left: 960, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Reveal from={from} to={to} style={{ fontSize: 42, fontWeight: 620, color: colors.yellow }}>{event.organizer}</Reveal>
        <div style={{ marginTop: 16, ...heading(172), lineHeight: 0.97 }}>
          <Reveal from={from + 4} to={to + 1}>Datathon</Reveal>
          <Reveal from={from + 8} to={to + 2}>{event.year}</Reveal>
        </div>
        <Reveal from={from + 13} to={to + 3} style={{ marginTop: 34, fontSize: 46, fontWeight: 560 }}>{shortDate(event.dates.start)} – {shortDate(event.dates.end)} {event.year}</Reveal>
        <Reveal from={from + 18} to={to + 4} style={{ marginTop: 26 }}><Pill color={colors.yellow}>Free to join</Pill></Reveal>
      </div>
    </AbsoluteFill>
  );
};
