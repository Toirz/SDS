import type { EventConfig } from "./types";

// Participant-facing facts from the Datathon Proposal AY26/27. Internal planning items
// (partner finalisation, internal grading, room bookings, shortlist sizes) stay out of the site.
const dates = {
  registrationOpens: "2026-12-28",
  registrationDeadline: "2027-01-14",
  workshopOne: "2027-01-16",
  workshopTwo: "2027-01-23",
  start: "2027-01-30",
  submissionDeadline: "2027-02-05",
  finalistsAnnounced: "2027-02-12",
  end: "2027-02-20",
};
const prizeAmount = "2,800";
// shortcut: both tracks still share the old single form; swap in each track's own form link.
const sharedRegistrationUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdu4_BHd9Aua3wc7cBTvlvC2P0KJeHwNw_lZVO8UYO1ft-jYg/viewform";

export const event: EventConfig = {
  name: "NUS SDS Datathon 2027",
  shortName: "NUS Datathon 2027",
  organizer: "NUS SDS",
  year: "2027",
  description: "NUS SDS Datathon 2027 is a free data science competition for undergraduates in Singapore, with online workshops, a beginner-friendly and an advanced track, and a finale at NUS.",
  hero: {
    motifCaption: "Data. Perspective. Possibility.",
  },
  audience: "Undergraduate students from any discipline at universities in Singapore",
  venue: "NUS, with online workshops",
  teamSize: "3–5 members, including at least 1 NUS student",
  entryFee: "Free for all participants",
  dates: {
    registrationOpens: dates.registrationOpens,
    registrationDeadline: dates.registrationDeadline,
    start: dates.start,
    end: dates.end,
  },
  prizes: {
    amount: prizeAmount,
    currency: "SGD",
    intro: "Bring your curiosity. Put your ideas to work.",
    perks: [
      { title: "Event T-shirt", detail: "For the first 100 participants" },
      { title: "Novelty cheques", detail: "For the top 3 teams in each track" },
      { title: "Finale meals", detail: "Lunch and dinner for participants on finale day" },
    ],
    categories: ["Category A", "Category B"].map((name) => ({
      name,
      awards: [
        { place: "1st Prize", amount: "800" },
        { place: "2nd Prize", amount: "400" },
        { place: "3rd Prize", amount: "200" },
      ],
    })),
  },
  contactEmail: "statistics.society@u.nus.edu",
  instagramUrl: "https://www.instagram.com/nus.sds/",
  sourcePostUrl: "https://www.instagram.com/p/DSr84_4EtkO/",
  registrationStatus: "open",
  logo: {
    src: "/images/sds-logo.jpg",
    alt: "NUS SDS yellow and amber geometric cube logo",
    width: 1080,
    height: 1080,
  },
  navigation: [
    { href: "/#about", label: "About" },
    { href: "/#tracks", label: "Tracks" },
    { href: "/workshops", label: "Workshops" },
    { href: "/#dates", label: "Key Dates" },
    { href: "/#faq", label: "FAQ" },
  ],
  overview: {
    title: "Curiosity meets real-world data.",
  },
  tracks: {
    title: "Two tracks. Find your starting point.",
    items: [
      {
        slug: "category-a",
        name: "Category A",
        level: "Beginner",
        registrationUrl: sharedRegistrationUrl,
        description: "New to datathons? Start here. Explore a real-world dataset, build your confidence and put your fundamentals to work.",
        challenge: "How can a shipping company use historical fuel prices, vessel information and operational constraints to make reliable fuel purchasing decisions across 12 vessels, while accounting for uncertain future fuel prices and physical fuel shortages? Participants analyse six months of historical fuel prices, estimate short-term future prices and develop a fuel purchasing plan that balances cost efficiency with operational reliability.",
        statement: {
          title: "The Bunker Dilemma: Fuel Purchasing Under Uncertainty",
          partner: "Cargill",
          overview: [
            "A global shipping company operates a fleet of 12 vessels travelling between different ports, each with its own fuel tank capacity, fuel consumption rate, current fuel reserves and sailing schedule.",
            "Marine fuel prices vary across ports and fluctuate over time. A vessel may face high fuel prices at its current port but expect lower prices at an upcoming destination. However, future prices and fuel availability are uncertain.",
            "A vessel may buy more fuel at its current port, wait for prices to fall, or travel to an alternative port where fuel is cheaper or more readily available. Each decision trades off fuel costs, extra fuel consumption, travel time, fuel availability and delivery deadlines. The challenge is to develop a reliable, cost-effective and explainable fuel purchasing strategy for the 12 vessels.",
          ],
        },
      },
      {
        slug: "category-b",
        name: "Category B",
        level: "Advanced",
        registrationUrl: sharedRegistrationUrl,
        description: "Ready for a deeper challenge? Take on a more demanding dataset and push your analytical and modelling skills further.",
        challenge: "Can you build an AI system that answers real-world questions accurately and in a culturally appropriate way? Using the ATLAS Arena Seed Prompt Dataset and datasets from the ATLAS Data catalogue, the system should retrieve appropriate knowledge, generate grounded responses and provide reliable evidence.",
        statement: {
          title: "Culturally-Grounded AI System",
          partner: "AI Singapore",
          overview: [
            "Singapore is one of the world's most international cities, but understanding it takes more than knowing where to visit. Everyday life is shaped by a uniquely Southeast Asian mix of languages, cultures, customs, food, social norms and local expressions. A visitor might know what a hawker centre is, but not why a packet of tissue paper is sitting alone on a table, or see kopi o gao siew dai on a menu with no idea what they are ordering. And these questions are rarely asked in only one language.",
            "The challenge is not only a lack of intelligence but a lack of rich, validated and representative local data. The ATLAS Arena shows what people actually want AI systems to understand: local terminology, cultural practices, etiquette, places, food, regulations and everyday knowledge across English, Mandarin, Malay, Singlish and other regional languages.",
          ],
        },
      },
    ],
  },
  workshops: {
    title: "Three workshops to get you ready.",
    intro: "Build the skills you need before the problem statements drop. Two sessions run online in January, and the third takes place in person at NUS on Opening Day.",
    items: [
      {
        name: "Workshop 1",
        title: "From data to decisions",
        host: "NUS SDS",
        date: dates.workshopOne,
        format: "Online",
        duration: "90 minutes",
        tone: "green",
        summary: "A practical, beginner-friendly walkthrough of a full data workflow: exploring data, making simple forecasts, optimising decisions and checking whether those decisions still hold up under uncertainty. The session uses a fictional retailer buying one product from three suppliers, so you learn the techniques without any competition data.",
        audience: "Beginners with basic Python, pandas and Matplotlib. Expect short explanations, live coding and quick questions.",
        agenda: [
          { time: "0–5 min", title: "Opening", detail: "The retail purchasing problem and the end-to-end workflow." },
          { time: "5–20 min", title: "Exploratory data analysis", detail: "Load historical prices, check missing values and outliers, and plot trends and rolling averages." },
          { time: "20–35 min", title: "Simple forecasting", detail: "Prediction horizons, and naive versus moving-average forecasts." },
          { time: "35–45 min", title: "Forecast evaluation", detail: "Chronological hold-outs, MAE and RMSE, and why future-data leakage is invalid." },
          { time: "45–65 min", title: "Purchasing optimisation", detail: "Demand, supplier capacity and unit costs, comparing a simple baseline with a linear-programming solution." },
          { time: "65–80 min", title: "Scenario analysis", detail: "Stress-test the plan under price rises and reduced supplier capacity, then re-optimise." },
          { time: "80–85 min", title: "Explaining decisions", detail: "Present an allocation with its cost, assumptions and trade-offs." },
          { time: "85–90 min", title: "Wrap-up and Q&A", detail: "Recap the techniques and pick up optional exercises." },
        ],
        tools: ["pandas", "NumPy", "Matplotlib", "scikit-learn", "SciPy"],
      },
      {
        name: "Workshop 2",
        title: "Frontier AI models and their limitations",
        host: "AI Singapore",
        date: dates.workshopTwo,
        format: "Online",
        duration: "About 1 hour",
        tone: "purple",
        summary: "AI Singapore leads about 45 minutes on frontier AI models and their limitations, followed by 15 minutes of Q&A.",
      },
      {
        name: "Workshop 3",
        title: "Industry case sharing",
        host: "Cargill",
        date: dates.start,
        format: "In person at NUS",
        duration: "On Opening Day",
        tone: "orange",
        summary: "An in-person session with Cargill at the opening ceremony, right after the problem statements are released.",
      },
    ],
  },
  milestones: [
    { label: "Registration opens", date: dates.registrationOpens, description: "Gather your team of 3 to 5 and register." },
    { label: "Registration closes", date: dates.registrationDeadline, description: "Last day to register, by 23:59." },
    { label: "Online workshop 1", date: dates.workshopOne, href: "/workshops", description: "90 minutes with the NUS SDS team: from exploring data to forecasting and optimising decisions." },
    { label: "Online workshop 2", date: dates.workshopTwo, href: "/workshops", description: "Led by AI Singapore: about 45 minutes on frontier AI models and their limitations, plus 15 minutes of Q&A." },
    { label: "Opening ceremony", date: dates.start, href: "/workshops", description: "At NUS. Problem statements are released, followed by an industry case sharing from Cargill." },
    { label: "Submission deadline", date: dates.submissionDeadline, description: "Submit your code and supporting materials online by 23:59." },
    { label: "Finalists announced", date: dates.finalistsAnnounced, description: "The top 5 teams from each category, 10 teams in total, advance to the finale." },
    { label: "Finale and closing", date: dates.end, description: "At NUS. Finalists present to the judges, followed by the prize presentation." },
  ],
  faq: [
    { question: "Who can participate?", answer: "All undergraduates currently enrolled at a Singapore university are welcome, regardless of your major!" },
    { question: "Which category can my team join?", answer: "Beginner is open to teams where every member is in Year 1 or Year 2. Advanced is open to all undergraduate years, so Y1s and Y2s can join too! Teams with any Year 3 or above members must enter Advanced." },
    { question: "Do I need prior experience?", answer: "No! Beginners and experienced participants are all welcome, and our workshops will help you get started." },
    { question: "Can I join alone?", answer: "No, you'll need to register as a team. Teams must have 3 to 5 members, including at least one NUS student. It's a great chance to team up with friends!" },
    { question: "Should I register early?", answer: "Yes! The first 100 participants to register will receive a free event T-shirt. Places are limited, so gather your team and sign up early!" },
    { question: "Is there a participation fee?", answer: "No! Participation is free for all eligible students." },
    { question: "Can my teammates be from different universities?", answer: "Yes! You can team up with undergraduates from different Singapore universities. Just make sure your team includes at least one NUS student and meets your category's eligibility requirements." },
    { question: "What if I don't have a full team?", answer: "You'll need a complete team of 3 to 5 members before registering. Ask your friends, classmates or coursemates to join you!" },
    { question: "Can I join more than one team or category?", answer: "Each participant can join only one team, and each team can enter only one category." },
    { question: "Is there a limit on Advanced category registrations?", answer: "Yes. The Advanced category is limited to the first 100 eligible teams. Additional eligible teams will be placed on a waitlist." },
    { question: "When and where does the event take place?", answer: "The Datathon runs from 30 January to 20 February 2027, with preliminary submissions due on 5 February. Workshops will take place online on 16 and 23 January." },
    { question: "What is the competition format?", answer: "There is a preliminary round followed by the Finale. The top five teams in each category will advance to present their solutions to a panel of judges." },
    { question: "How many times can we submit?", answer: "You can submit as many times as you like before the deadline. Only your latest submission received before the deadline will be considered for judging." },
  ],
  registrationQuestion: "How can I register?",
  registrationMessages: {
    unavailable: "Registration is unavailable through this website. Please contact NUS SDS for registration enquiries.",
    open: "Gather your team, choose your category and complete the relevant team registration form on our website. Please submit only one registration per team.",
    closed: "Registration is closed. Please contact NUS SDS if you have questions.",
  },
  contactQuestion: "How can I contact the organisers?",
  closing: {
    title: "Great questions start here.",
    intro: "Explore the event, bring your curiosity and connect with NUS SDS for more information.",
    contactLabel: "Have a question? Get in touch",
  },
};

// Explicit UTC formatting preserves date-only values in every server timezone.
export function formatEventDate(value: string, month: "short" | "long" = "long") {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month, year: "numeric", timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
