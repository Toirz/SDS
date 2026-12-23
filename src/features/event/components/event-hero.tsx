import Image from "next/image";
import { Container } from "@/components/ui/container";
import { event, formatEventDate } from "@/features/event/config";
import { RegistrationCTA } from "./registration-cta";
import { CargillLogo } from "./cargill-logo";
import { HeroTitle } from "./hero-title";
import { HeroVideo } from "./hero-video";

// Official files from the sponsors, cropped to the artwork; width and height are the displayed size. Dark-theme versions are in globals.css.
const sponsors = [
  { name: "Cargill" },
  { name: "AI Singapore", logo: { file: "aisg.png", width: 150, height: 26 } },
  { name: "Casio", logo: { file: "casio.png", width: 106, height: 20 } },
  { name: "gradSingapore", logo: { file: "gradsg.png", width: 131, height: 28 } },
  { name: "Cloudflare", logo: { file: "cloudflare.png", width: 105, height: 36 } },
  { name: "Impact Mints", logo: { file: "impact-mints.png", width: 58, height: 46 } },
];

export function EventHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container className="hero-inner">
        <p className="hero-badge">
          <time dateTime={event.dates.start}>{formatEventDate(event.dates.start, "short")}</time>
          <span aria-hidden="true"> — </span><span className="sr-only"> to </span>
          <time dateTime={event.dates.end}>{formatEventDate(event.dates.end, "short")}</time>
          <span className="hero-badge-free" data-tone="green">{event.entryFee.replace(/ for all participants$/, "")} to join</span>
        </p>
        <HeroTitle name={event.name} organizer={event.organizer} year={event.year} />
        <div className="hero-actions"><RegistrationCTA /><a className="button button-secondary" href="#about">About the event <span aria-hidden="true">↓</span></a></div>
        <HeroVideo
          src="/videos/datathon-promo.mp4"
          poster="/videos/datathon-promo-poster.jpg"
          label={`${event.name} promo video: the Category A and Category B challenges, key dates, team rules, prizes and the registration deadline.`}
        />
        <p className="hero-sponsors-label">Sponsored by</p>
        <ul className="hero-sponsors">
          {sponsors.map(({ name, logo }) => (
            <li key={name}>
              {logo ? <Image src={`/images/sponsors/${logo.file}`} width={logo.width} height={logo.height} alt={name} unoptimized /> : <CargillLogo />}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
