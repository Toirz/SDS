import { event } from "@/features/event/config";
import { getRegistrationState } from "@/features/event/registration";
import type { Track } from "@/features/event/types";

// Without a track the CTA leads to the track cards, where each track has its own form.
export function RegistrationCTA({ track }: { track?: Track }) {
  const { registrationStatus } = event;
  if (!track && registrationStatus === "open") {
    // A native anchor re-scrolls even when the URL already ends in #tracks; next/link treats that as a no-op.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    return <a className="button button-primary" href="/#tracks">Register now</a>;
  }
  const { label, href } = getRegistrationState({ registrationStatus, registrationUrl: track?.registrationUrl ?? null });

  return href && track ? (
    <a className="button button-primary" href={href} target="_blank" rel="noopener noreferrer">
      Register for {track.name}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <button className="button button-primary" type="button" disabled>{label}</button>
  );
}
