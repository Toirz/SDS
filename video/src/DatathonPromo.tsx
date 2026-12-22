import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, staticFile } from "remotion";
import { Background } from "./components/Background";
import { Dots } from "./components/Dots";
import { Logo } from "./components/Logo";
import { CallToAction } from "./scenes/CallToAction";
import { Dates } from "./scenes/Dates";
import { Opening } from "./scenes/Opening";
import { Prizes } from "./scenes/Prizes";
import { Team } from "./scenes/Team";
import { Tracks } from "./scenes/Tracks";
import { colors, fontFamily } from "./theme";

loadFont({ family: "Inter", url: staticFile("fonts/InterVariable.woff2"), weight: "100 900" });

/** No cuts: one background, one logo and one set of dots run through every scene; the scenes only add their text. */
export const DatathonPromo = () => (
  <AbsoluteFill style={{ fontFamily, color: colors.text, fontFeatureSettings: '"cv11", "ss01"' }}>
    <Background />
    <Logo />
    <Dots />
    <Opening />
    <Tracks />
    <Dates />
    <Team />
    <Prizes />
    <CallToAction />
  </AbsoluteFill>
);
