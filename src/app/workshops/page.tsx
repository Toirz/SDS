import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { event, formatEventDate } from "@/features/event/config";

export const metadata: Metadata = {
  title: `Workshops | ${event.name}`,
  description: event.workshops.intro,
};

const weekday = (date: string) => new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

export default function WorkshopsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="statement" data-tone="green">
      <section className="section statement-hero">
        <Container className="statement-intro workshops-hero">
          <Link className="statement-back" href="/#about"><span aria-hidden="true">←</span> Back to the event</Link>
          <p className="section-label">Workshops</p>
          <h1>{event.workshops.title}</h1>
          <p className="statement-partner">{event.workshops.intro}</p>
        </Container>
      </section>

      <Container className="statement-body">
        <ol className="workshop-list">
          {event.workshops.items.map(({ name, title, host, date, format, duration, tone, summary, audience, agenda, tools }) => {
            // shortcut: summaries over ~300 chars are clamped to 3 lines; tune if one ever cuts too early or late.
            const hasMore = Boolean(audience || agenda || tools) || summary.length > 300;
            return (
              <li className="workshop" data-tone={tone} key={name}>
                <div className="workshop-when">
                  <p className="eyebrow">{name}</p>
                  <time className="workshop-date" dateTime={date}>
                    <strong>{formatEventDate(date, "short").replace(/ \d{4}$/, "")}</strong>
                    <span>{weekday(date)}</span>
                  </time>
                </div>
                <div className="workshop-main">
                  <div className="workshop-meta">
                    <p className="workshop-host">Led by {host}</p>
                    <ul className="workshop-facts">
                      <li>{format}</li>
                      <li>{duration}</li>
                    </ul>
                  </div>
                  <h2>{title}</h2>
                  <p className="workshop-summary">{summary}</p>
                  {hasMore && (
                    <details className="workshop-more">
                      <summary><span className="workshop-more-open">More</span><span className="workshop-more-close">Less</span><span aria-hidden="true">↓</span></summary>
                      {audience && <p className="workshop-note"><strong>Who it&apos;s for:</strong> {audience}</p>}
                      {agenda && (
                        <ol className="workshop-agenda" aria-label={`${name} agenda`}>
                          {agenda.map((item) => (
                            <li key={item.time}><span className="workshop-agenda-time">{item.time}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div></li>
                          ))}
                        </ol>
                      )}
                      {tools && <ul className="workshop-facts" aria-label="Tools used">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>}
                    </details>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </main>
  );
}
