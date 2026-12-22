import { colors } from "../theme";

/** Top view of a cargo vessel, bow pointing right, centred on the origin. */
export const Ship = ({ transform, opacity = 1 }: { transform: string; opacity?: number }) => (
  <g transform={transform} opacity={opacity}>
    <path d="M 32 0 Q 20 -11 6 -11 H -26 Q -30 -11 -30 -7 V 7 Q -30 11 -26 11 H 6 Q 20 11 32 0 Z" fill={colors.text} />
    <path d="M -24 -6 H -17 V 6 H -24 Z M -11 -6 H -3 V 6 H -11 Z M 1 -6 H 9 V 6 H 1 Z" fill={colors.bg} opacity={0.75} />
  </g>
);
