export type RegistrationStatus = "unavailable" | "open" | "closed";

export interface RegistrationSettings {
  registrationUrl: string | null;
  registrationStatus: RegistrationStatus;
}

export interface EventConfig {
  registrationStatus: RegistrationStatus;
  name: string;
  shortName: string;
  organizer: string;
  year: string;
  description: string;
  hero: { motifCaption: string };
  audience: string;
  venue: string;
  teamSize: string;
  entryFee: string;
  dates: { registrationOpens: string; registrationDeadline: string; start: string; end: string };
  prizes: { amount: string; currency: string; intro: string; perks: { title: string; detail: string }[]; categories: { name: string; awards: { place: string; amount: string }[] }[] };
  contactEmail: string;
  instagramUrl: string;
  sourcePostUrl: string;
  logo: { src: string; alt: string; width: number; height: number };
  navigation: { href: string; label: string }[];
  overview: { title: string };
  tracks: { title: string; items: Track[] };
  workshops: { title: string; intro: string; items: Workshop[] };
  milestones: { label: string; date: string; description: string; href?: string }[];
  faq: { question: string; answer: string }[];
  registrationQuestion: string;
  registrationMessages: Record<RegistrationStatus, string>;
  contactQuestion: string;
  closing: { title: string; intro: string; contactLabel: string };
}

export interface Track {
  slug: string;
  name: string;
  level: string;
  registrationUrl: string | null;
  description: string;
  challenge: string;
  statement: {
    title: string;
    partner: string;
    overview: string[];
  };
}

export interface Workshop {
  name: string;
  title: string;
  host: string;
  date: string;
  format: string;
  duration: string;
  tone: "green" | "purple" | "orange";
  summary: string;
  audience?: string;
  agenda?: { time: string; title: string; detail: string }[];
  tools?: string[];
}
