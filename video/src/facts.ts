import { event } from "../../src/features/event/config";

// Every fact on screen comes from the website config. Where the video rephrases a sentence, `must` stops the render
// as soon as the website no longer says the same thing.
function must(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Promo video is out of sync with the website config: ${message}`);
}
const answer = (question: string) => event.faq.find((item) => item.question === question)?.answer ?? "";

const [trackA, trackB] = event.tracks.items;
must(event.tracks.items.length === 2, "expected two tracks");
must(/12 vessels/.test(trackA.challenge) && /shortages/.test(trackA.challenge) && /uncertain future fuel prices/.test(trackA.challenge), "Category A challenge");
must(/buy more fuel at its current port, wait for prices to fall, or travel to an alternative port/.test(trackA.statement.overview.join(" ")), "Category A options");
must(/ATLAS/.test(trackB.challenge) && /retrieve/.test(trackB.challenge) && /grounded/.test(trackB.challenge) && /evidence/.test(trackB.challenge), "Category B challenge");
must(/kopi o gao siew dai/.test(trackB.statement.overview.join(" ")) && /tissue paper/.test(trackB.statement.overview.join(" ")), "Category B examples");
must(/English, Mandarin, Malay, Singlish/.test(trackB.statement.overview.join(" ")), "Category B languages");

must(trackA.statement.partner === "Cargill" && trackB.statement.partner === "AI Singapore", "partner logos");

const eligibility = answer("Which category can my team join?");
must(/every member is in Year 1 or Year 2/.test(eligibility) && /Advanced is open to all undergraduate years/.test(eligibility), "category eligibility");
must(/^3–5 members, including at least 1 NUS student$/.test(event.teamSize), "team size");
must(/Undergraduate students from any discipline at universities in Singapore/.test(event.audience), "audience");
must(/only one registration per team/.test(event.registrationMessages.open), "registration rule");
must(/^Free /.test(event.entryFee), "entry fee");

const cash = event.prizes.categories.flatMap((category) => category.awards).reduce((sum, award) => sum + Number(award.amount), 0);
const [prizesA, prizesB] = event.prizes.categories.map((category) => category.awards.map((award) => award.amount).join());
must(event.prizes.categories.length === 2 && prizesA === prizesB, "the two categories no longer have the same prizes");
must(cash === Number(event.prizes.amount.replace(/\D/g, "")), "prize total does not equal the sum of the awards");

const STOPS = ["Registration closes", "Online workshop 1", "Online workshop 2", "Opening ceremony", "Submission deadline", "Finale and closing"];
const stops = event.milestones
  .filter((milestone) => STOPS.includes(milestone.label))
  .map(({ label, date, description }) => ({
    label,
    date,
    note: /^At NUS/.test(description) ? "At NUS" : /23:59/.test(description) ? "By 23:59" : "",
  }));
must(stops.length === STOPS.length, "a key date was renamed or removed");
must(stops.every((stop, i) => i === 0 || stops[i - 1].date < stop.date), "key dates are out of order");

export const facts = {
  cash,
  trackA,
  trackB,
  stops,
  instagram: `@${event.instagramUrl.replace(/\/$/, "").split("/").pop()}`,
};
