import { Composition } from "remotion";
import { DatathonPromo } from "./DatathonPromo";
import { FPS, HEIGHT, TICKS, WIDTH } from "./theme";

export const RemotionRoot = () => (
  <Composition
    id="DatathonPromo"
    component={DatathonPromo}
    durationInFrames={(TICKS * FPS) / 30}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
