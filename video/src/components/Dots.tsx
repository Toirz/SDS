import { COUNT, dotAt } from "../formations";
import { HEIGHT, useTick, WIDTH } from "../theme";

/** Every dot is drawn as a short streak from where it just was, which reads as motion blur. */
export const Dots = () => {
  const tick = useTick();
  return (
    <svg width={WIDTH} height={HEIGHT} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: COUNT }, (_, i) => {
        const dot = dotAt(i, tick);
        if (dot.alpha < 0.01 || dot.r < 0.1) return null;
        const before = dotAt(i, tick, 0.9);
        return <line key={i} x1={before.x} y1={before.y} x2={dot.x} y2={dot.y + 0.01} stroke={dot.color} strokeWidth={dot.r * 2} strokeLinecap="round" opacity={dot.alpha} />;
      })}
    </svg>
  );
};
