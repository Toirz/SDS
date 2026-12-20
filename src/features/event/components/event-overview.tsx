import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading, type Tone } from "@/components/ui/section-heading";
import { event, formatEventDate } from "@/features/event/config";
import { RevealDetails } from "./reveal-details";

type Fact = { label: string; tone: Tone; value: string; icon: string; href?: string };

export function EventOverview() {
  const online = event.workshops.items.filter(({ format }) => format === "Online").length;
  // The first row holds the three facts that lead somewhere; the rest are plain facts.
  const facts: Fact[] = [
    { label: "Event dates", tone: "blue", value: `${formatEventDate(event.dates.start, "short")} — ${formatEventDate(event.dates.end, "short")}`, href: "#dates", icon: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" },
    { label: "Workshops", tone: "green", value: `${event.workshops.items.length} workshops: ${online} online, ${event.workshops.items.length - online} at NUS`, href: "/workshops", icon: "M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3m4 18 5-5 5 5" },
    { label: "Prizes", tone: "orange", value: `${event.prizes.currency} ${event.prizes.amount} in cash`, href: "#prizes", icon: "M8 21h8m-4-5v5M7 3h10v7a5 5 0 0 1-10 0V3ZM7 5H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4" },
    { label: "Venue", tone: "red", value: event.venue, icon: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" },
    { label: "Team size", tone: "purple", value: event.teamSize, icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm14 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" },
    { label: "Eligibility", tone: "pink", value: event.audience, icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 3a4 4 0 0 1 0 8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" },
  ];

  return (
    <section id="about" tabIndex={-1} className="section overview" aria-label="About the event">
      <Container>
        <SectionHeading title={event.overview.title} label="About" tone="blue" icon="info" highlight="real-world data" />
        <RevealDetails className="event-details">
          {facts.map(({ label, tone, value, icon, href }, index) => (
            <div key={label} data-tone={tone} data-linked={href ? "true" : undefined} style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}>
              <dt className="eyebrow"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>{label}</dt>
              <dd>{value}</dd>
              {href && (
                <dd className="event-detail-link">
                  <Link href={href}>Details<span className="sr-only"> about {label.toLowerCase()}</span><span aria-hidden="true">→</span></Link>
                </dd>
              )}
            </div>
          ))}
        </RevealDetails>
      </Container>
    </section>
  );
}
