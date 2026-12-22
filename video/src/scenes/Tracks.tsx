import { AbsoluteFill, Img, staticFile } from "remotion";
import { CargillLogo } from "../../../src/features/event/components/cargill-logo";
import type { Track } from "../../../src/features/event/types";
import { Ship } from "../components/Ship";
import { heading, Pill, Reveal } from "../components/Text";
import { facts } from "../facts";
import { evidenceLit, ports, rounds, SHIPS, shipAt, shipsVisible, SHORT_SUPPLY } from "../formations";
import { colors, progress, T, useTick, window01 } from "../theme";

// Cargill guidelines pp. 9, 12, 13: white wordmark with the green leaf on dark, about 4% of the frame's diagonal high,
// clear space of a fifth of the width (the 38px gap beside it).
const cargill = <div style={{ width: 189, height: 88, flexShrink: 0, color: "#ffffff" }}><CargillLogo /></div>;
// The logo file is only the tree, so the name stays next to it, as on the website.
const aiSingapore = (
  <div style={{ display: "flex", alignItems: "center", gap: 18, height: 88, fontSize: 40, fontWeight: 650, letterSpacing: "-0.02em", color: colors.text }}>
    <Img src={staticFile("images/sponsors/aisg.png")} style={{ height: 80 }} />{facts.trackB.statement.partner}
  </div>
);

/** Both categories share this column: every line of B rolls in as the same line of A rolls out. */
const Intro = ({ track, color, logo, title, details, from, to }: { track: Track; color: string; logo: React.ReactNode; title: string[]; details: string[]; from: number; to: number }) => (
  <div style={{ position: "absolute", left: 120, top: 225, width: 740 }}>
    <Reveal from={from} to={to}><Pill color={color}>{track.name} · {track.level}</Pill></Reveal>
    <div style={{ marginTop: 34, ...heading(92) }}>{title.map((line, i) => <Reveal key={line} from={from + 4 + i * 3} to={to + 1 + i}>{line}</Reveal>)}</div>
    <div style={{ marginTop: 34, fontSize: 35, lineHeight: 1.42, color: colors.muted }}>{details.map((line, i) => <Reveal key={line} from={from + 14 + i * 3} to={to + 4 + i}>{line}</Reveal>)}</div>
    <Reveal from={from + 24} to={to + 7} style={{ marginTop: 34, fontSize: 32, color: colors.muted }}>
      <div style={{ display: "flex", alignItems: "center", gap: 38, whiteSpace: "nowrap" }}>Problem statement by {logo}</div>
    </Reveal>
  </div>
);

const choices = [{ ship: 2, label: "Buy now", dx: 0, dy: 0 }, { ship: 1, label: "Wait", dx: 0, dy: 0 }, { ship: 5, label: "Another port", dx: 140, dy: 20 }];

const Voyage = () => {
  const tick = useTick();
  const visible = shipsVisible(tick);
  const short = window01(tick, T.a + 78, T.b - 6);
  const port = ports[SHORT_SUPPLY];
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {ports.map((p, i) => {
          const ring = window01(tick, T.a + 40 + i * 3, T.b - 4);
          const pulse = i === SHORT_SUPPLY ? short * (10 + 8 * Math.sin(tick / 5)) : 0;
          return <circle key={i} cx={p.x} cy={p.y} r={ring * 34 + pulse} fill={i === SHORT_SUPPLY && short > 0.4 ? colors.red : colors.green} opacity={0.2 * ring} />;
        })}
        {visible > 0 && Array.from({ length: SHIPS }, (_, s) => { const p = shipAt(s, tick); return <Ship key={s} opacity={visible} transform={`translate(${p.x} ${p.y}) rotate(${p.angle}) scale(${0.4 + visible * 0.75})`} />; })}
        <g fontSize={32} fontWeight={650} fill={colors.red} opacity={short}><text x={port.x + 64} y={port.y - 6}>Fuel</text><text x={port.x + 64} y={port.y + 32}>shortage</text></g>
      </svg>
      {choices.map(({ ship, label, dx, dy }, i) => {
        const p = shipAt(ship, tick);
        const pop = window01(tick, T.a + 96 + i * 16, T.b - 6 + i * 2, 18);
        return (
          <div key={label} style={{ position: "absolute", left: p.x + dx, top: p.y + dy - 34, transform: `translate(-50%, -100%) translateY(${(1 - pop) * 24}px) scale(${0.7 + pop * 0.3})`, transformOrigin: "50% 100%", opacity: pop, padding: "12px 24px", borderRadius: 16, background: colors.yellow, color: colors.ink, fontSize: 32, fontWeight: 680, whiteSpace: "nowrap" }}>{label}</div>
        );
      })}
    </>
  );
};

// Questions come from the problem statement; the answers are examples of what a good system would say.
const chat = [
  { question: "What is kopi o gao siew dai?", answer: "Strong black coffee, with less sugar." },
  { question: "Why is there tissue paper on the table?", answer: "Someone is saving that seat." },
];
const QUESTION_Y = 300;
const ANSWER_Y = 800;

const Evidence = () => {
  const tick = useTick();
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {rounds.flatMap((round, i) => round.evidence.map((p, k) => {
          const lit = evidenceLit(i, k, tick);
          const down = progress(tick, round.ask + 30 + k * 4, round.ask + 44 + k * 4) * (lit > 0 ? 1 : 0);
          const link = (d: string, drawn: number) => <path d={d} fill="none" stroke={colors.yellow} strokeWidth={2.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - drawn} opacity={lit * 0.7} />;
          return (
            <g key={`${i}-${k}`}>
              {lit > 0 && link(`M 1360 ${QUESTION_Y} C 1360 ${QUESTION_Y + 110}, ${p.x} ${p.y - 130}, ${p.x} ${p.y - 20}`, progress(tick, round.ask + 8 + k * 4, round.ask + 22 + k * 4))}
              {down > 0 && link(`M ${p.x} ${p.y + 20} C ${p.x} ${p.y + 120}, 1360 ${ANSWER_Y - 110}, 1360 ${ANSWER_Y}`, down)}
              <text x={p.x} y={p.y + 9} textAnchor="middle" fontSize={26} fontWeight={750} fill={colors.ink} opacity={lit}>{k + 1}</text>
            </g>
          );
        }))}
      </svg>
      {chat.map(({ question, answer }, i) => {
        const { ask, end } = rounds[i];
        const q = window01(tick, ask - 4, end + 2, 18);
        const a = window01(tick, ask + 40, end, 18);
        const bubble = (show: number, dir: number): React.CSSProperties => ({ position: "absolute", left: 1360, whiteSpace: "nowrap", fontSize: 38, fontWeight: 600, padding: "24px 36px", opacity: show, transform: `translateX(-50%) translateY(${(1 - show) * 40 * dir}px) scale(${0.88 + show * 0.12})` });
        return (
          <div key={question}>
            <div style={{ ...bubble(q, -1), top: QUESTION_Y - 94, borderRadius: "34px 34px 10px 34px", background: colors.orange, color: colors.ink }}>{question}</div>
            <div style={{ ...bubble(a, 1), top: ANSWER_Y, borderRadius: "10px 34px 34px 34px", background: colors.surface, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ marginRight: 8 }}>{answer}</span>
              {[1, 2, 3].map((n) => <span key={n} style={{ width: 38, height: 38, borderRadius: 19, background: colors.yellow, color: colors.ink, fontSize: 24, fontWeight: 750, display: "grid", placeItems: "center" }}>{n}</span>)}
            </div>
          </div>
        );
      })}
    </>
  );
};

export const Tracks = () => {
  const [titleA, subtitleA] = facts.trackA.statement.title.split(": ");
  return (
    <AbsoluteFill>
      <Voyage />
      <Evidence />
      <Intro track={facts.trackA} color={colors.green} logo={cargill} title={titleA.split(/ (?=Dilemma)/)} details={[subtitleA, "12 vessels, moving prices, short supply."]} from={T.a + 20} to={T.b + 2} />
      <Intro track={facts.trackB} color={colors.orange} logo={aiSingapore} title={facts.trackB.statement.title.split(/(?<=-)| (?=System)/)} details={["Answers local questions with evidence", "from ATLAS data, in English, Mandarin,", "Malay and Singlish."]} from={T.b + 10} to={T.dates} />
    </AbsoluteFill>
  );
};
