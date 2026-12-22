import { AbsoluteFill } from "remotion";
import { event } from "../../../src/features/event/config";
import { heading, Pill, Reveal } from "../components/Text";
import { halfCentre, landedCash, PODIUM, steps } from "../formations";
import { colors, T, useTick, window01 } from "../theme";

const { currency, categories } = event.prizes;

export const Prizes = () => {
  const tick = useTick();
  const [from, to] = [T.prizes + 18, T.cta];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 200, ...heading(96) }}>
        <Reveal from={from} to={to}><span style={{ color: colors.yellow, fontVariantNumeric: "tabular-nums" }}>{currency} {landedCash(tick).toLocaleString("en-US")}</span> in cash.</Reveal>
      </div>
      <Reveal from={from + 8} to={to + 2} style={{ position: "absolute", left: 120, top: 326, fontSize: 36, color: colors.muted }}>Each category awards the same three prizes.</Reveal>
      {steps.map((step, i) => {
        // 3rd, 2nd, then 1st, as at a prize ceremony.
        const pop = window01(tick, T.prizes + 56 - i * 6, to - 4, 18);
        const size = [150, 112, 92][i];
        return (
          <div key={step.place} style={{ position: "absolute", left: step.x - 200, width: 400, bottom: 1080 - step.top + 16, textAlign: "center", opacity: pop, transform: `translateY(${(1 - pop) * 40}px)` }}>
            <div style={{ fontSize: 36, fontWeight: 600, color: colors.muted }}>{step.place.replace(" Prize", "")}</div>
            <div style={{ ...heading(size), color: i === 0 ? colors.yellow : colors.text }}>{step.amount}</div>
          </div>
        );
      })}
      {categories.map((category, c) => (
        <div key={category.name} style={{ position: "absolute", left: steps[0].x + halfCentre(c) - 150, width: 300, top: PODIUM.base + 26, textAlign: "center" }}>
          <Reveal from={T.prizes + 34 + c * 5} to={to + c}><Pill color={[colors.green, colors.orange][c]}>{category.name}</Pill></Reveal>
        </div>
      ))}
    </AbsoluteFill>
  );
};
