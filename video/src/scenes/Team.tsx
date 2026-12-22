import { AbsoluteFill } from "remotion";
import { heading, Pill, Reveal } from "../components/Text";
import { facts } from "../facts";
import { people } from "../formations";
import { colors, T, useTick, window01 } from "../theme";

const tracks = [
  { track: facts.trackA, color: colors.green },
  { track: facts.trackB, color: colors.orange },
];

export const Team = () => {
  const tick = useTick();
  const to = T.prizes;
  const nus = window01(tick, T.team + 44, to - 4);
  const optional = window01(tick, T.team + 50, to - 4);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 200, ...heading(96) }}><Reveal from={T.team + 12} to={to}>Bring a team of 3–5.</Reveal></div>
      <div style={{ position: "absolute", left: people[0] - 100, top: 632, width: 200, textAlign: "center", fontSize: 34, fontWeight: 700, color: colors.yellow, opacity: nus }}>NUS</div>
      <div style={{ position: "absolute", left: people[3] - 100, top: 632, width: people[4] - people[3] + 200, textAlign: "center", fontSize: 32, color: colors.muted, opacity: optional }}>Optional</div>
      <div style={{ position: "absolute", left: 120, top: 740, fontSize: 40, lineHeight: 1.45 }}>
        <Reveal from={T.team + 30} to={to + 2} style={{ fontWeight: 650 }}>At least one NUS student per team</Reveal>
        <Reveal from={T.team + 34} to={to + 3} style={{ color: colors.muted }}>Undergraduates from any major, at any university in Singapore</Reveal>
      </div>
      <div style={{ position: "absolute", left: 1370, top: 440 }}>
        <div style={{ display: "flex", gap: 16 }}>
          {tracks.map(({ track, color }, i) => <Reveal key={track.slug} from={T.team + 26 + i * 8} to={to + i}><Pill color={color}>{track.name}</Pill></Reveal>)}
        </div>
        <div style={{ marginTop: 20, ...heading(48), letterSpacing: "-0.03em", lineHeight: 1.15 }}>{["Both open to all", "undergraduate years"].map((line, k) => <Reveal key={line} from={T.team + 38 + k * 3} to={to + 2 + k}>{line}</Reveal>)}</div>
      </div>
    </AbsoluteFill>
  );
};
