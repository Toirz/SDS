import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { event } from "@/features/event/config";
import { RegistrationCTA } from "@/features/event/components/registration-cta";
import { AdvancedArt, AdvancedSpill, BeginnerArt } from "@/features/event/components/track-art";

type Props = { params: Promise<{ slug: string }> };

const findTrack = (slug: string) => event.tracks.items.findIndex((track) => track.slug === slug);

export function generateStaticParams() {
  return event.tracks.items.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const track = event.tracks.items[findTrack((await params).slug)];
  if (!track) return {};
  const title = `${track.name}: ${track.statement.title} | ${event.name}`;
  return { title, description: track.challenge, openGraph: { title, description: track.challenge } };
}

export default async function TrackPage({ params }: Props) {
  const index = findTrack((await params).slug);
  if (index < 0) notFound();
  const track = event.tracks.items[index];
  const { name, level, challenge, statement } = track;
  const advanced = index > 0;
  const tone = advanced ? "orange" : "green";
  const other = event.tracks.items[advanced ? 0 : 1];

  return (
    <main id="main-content" tabIndex={-1} className="statement" data-tone={tone}>
      <section className="section statement-hero">
        <Container className="statement-hero-grid">
          <div className="statement-intro">
            <Link className="statement-back" href="/#tracks"><span aria-hidden="true">←</span> All tracks</Link>
            <p className="section-label">{name} · {level}</p>
            <h1>{statement.title}</h1>
            <p className="statement-partner">Problem statement by <strong>{statement.partner}</strong></p>
            <div className="hero-actions"><RegistrationCTA track={track} /><Link className="button button-secondary" href={`/tracks/${other.slug}`}>See {other.name} <span aria-hidden="true">→</span></Link></div>
          </div>
          <div className={`track-panel${advanced ? " track-panel-advanced" : ""}`} aria-hidden="true">
            <div className="track-stage">
              <div className="track-art-frame">{advanced ? <AdvancedArt /> : <BeginnerArt />}</div>
              {advanced && <AdvancedSpill />}
            </div>
          </div>
        </Container>
      </section>

      <Container className="statement-body">
        <section className="statement-block">
          <h2>Problem statement</h2>
          <p className="statement-question">{challenge}</p>
        </section>

        <section className="statement-block">
          <h2>Overview</h2>
          <div className="statement-prose">{statement.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </section>
      </Container>
    </main>
  );
}
