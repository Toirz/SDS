import { Container } from "@/components/ui/container";
import { event } from "@/features/event/config";
import { RegistrationCTA } from "./registration-cta";

export function EventClosing() {
  return (
    <section className="closing" aria-label="Register or contact us">
      <Container className="closing-inner">
        <div className="closing-actions"><RegistrationCTA /><a className="contact-link" href={`mailto:${event.contactEmail}`}>{event.closing.contactLabel}<span aria-hidden="true">↗</span></a></div>
      </Container>
    </section>
  );
}
