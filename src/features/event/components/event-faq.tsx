import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { event } from "@/features/event/config";
import { getRegistrationState } from "@/features/event/registration";
import { FAQItem } from "./faq-item";
import { RegistrationCTA } from "./registration-cta";

export function EventFAQ() {
  const { href } = getRegistrationState(event);
  const registrationMessage = event.registrationMessages[href ? "open" : event.registrationStatus === "closed" ? "closed" : "unavailable"];

  return (
    <section id="faq" tabIndex={-1} className="section faq" aria-label="Frequently asked questions">
      <Container className="faq-grid">
        <SectionHeading title="A few things to know." label="FAQ" tone="pink" icon="help" highlight="to know" />
        <div className="faq-list">
          {event.faq.map(({ question, answer }) => <FAQItem key={question} question={question}><p>{answer}</p></FAQItem>)}
          <FAQItem question={event.registrationQuestion}><p>{registrationMessage}</p><RegistrationCTA /></FAQItem>
          <FAQItem question={event.contactQuestion}><p>Have a question? Email us at <a href={`mailto:${event.contactEmail}`}>{event.contactEmail}</a> or drop us a message on Instagram at <a href={event.instagramUrl}>@nus.sds</a>. We&apos;re happy to help!</p></FAQItem>
        </div>
      </Container>
    </section>
  );
}
