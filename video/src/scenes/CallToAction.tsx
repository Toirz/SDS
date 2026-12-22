import { AbsoluteFill } from "remotion";
import { event, formatEventDate } from "../../../src/features/event/config";
import { heading, Reveal } from "../components/Text";
import { facts } from "../facts";
import { colors, T } from "../theme";

export const CallToAction = () => {
  const [from, to] = [T.cta + 26, T.loop - 4];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 960, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Reveal from={from} to={to} style={{ fontSize: 42, fontWeight: 620, color: colors.yellow }}>{event.name}</Reveal>
        <div style={{ marginTop: 22, ...heading(132) }}>
          <Reveal from={from + 4} to={to + 1}>Register by</Reveal>
          <Reveal from={from + 8} to={to + 2}>{formatEventDate(event.dates.registrationDeadline).replace(/ \d{4}$/, "")}.</Reveal>
        </div>
        <div style={{ marginTop: 36, fontSize: 40, lineHeight: 1.45, color: colors.muted }}>
          <Reveal from={from + 14} to={to + 3}>One form per team.</Reveal>
          <Reveal from={from + 17} to={to + 4}>Pick {facts.trackA.name} or {facts.trackB.name}.</Reveal>
        </div>
        <Reveal from={from + 23} to={to + 5} style={{ marginTop: 32, fontSize: 40, fontWeight: 650 }}>{facts.instagram}</Reveal>
      </div>
    </AbsoluteFill>
  );
};
