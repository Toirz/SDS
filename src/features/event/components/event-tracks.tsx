import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { event } from "@/features/event/config";
import { RegistrationCTA } from "./registration-cta";
import { AdvancedArt, AdvancedSpill, BeginnerArt } from "./track-art";

export function EventTracks() {
  return (
    <section id="tracks" tabIndex={-1} className="section tracks" aria-label="Competition tracks">
      <Container>
        <SectionHeading title={event.tracks.title} label="Tracks" tone="purple" icon="layers" highlight="starting point" />
        <div className="track-list">
          {event.tracks.items.map((track, index) => {
            const { slug, name, level, challenge } = track;
            const advanced = index > 0;
            return (
              <article className={`track-panel${advanced ? " track-panel-advanced" : ""}`} data-tone={advanced ? "orange" : "green"} key={name}>
                <div className="track-head">
                  <div>
                    <h3 className="track-title">{name} Dataset <span>({level})</span></h3>
                    <p className="sr-only">{challenge}</p>
                  </div>
                  <div className="track-actions">
                    <Link className="track-arrow" href={`/tracks/${slug}`}>
                      More detail<span className="sr-only"> on the {name} problem statement</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </Link>
                    <RegistrationCTA track={track} />
                  </div>
                </div>
                <div className="track-stage" aria-hidden="true">
                  <div className="track-art-frame">{advanced ? <AdvancedArt /> : <BeginnerArt />}</div>
                  {advanced && <AdvancedSpill />}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
