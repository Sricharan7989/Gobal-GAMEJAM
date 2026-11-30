import type {
  FaqItem,
  NavLink,
  Prize,
  Sponsor,
  TimelineItem,
  Track,
} from "./types";

export const event = {
  name: "PixelForge 2027", // TODO: confirm
  college: "Your College of Engineering", // TODO: confirm
  city: "Hyderabad", // TODO: confirm
  dates: "30–31 January 2027", // TODO: confirm
  venue: "Main Auditorium and CS Block Labs", // TODO: confirm
  contactEmail: "hello@example.com", // TODO: confirm
};

export const hero = {
  eyebrow: "30-hour gaming hackathon", // TODO: confirm
  headline: "Build the game you wish existed.",
  subheadline: "Two days, one campus, playable games by student teams.",
  primaryCta: "Register your team",
  secondaryCta: "Explore tracks",
  scrollCue: "Scroll",
  statsLoading: "Loading",
  statsUnavailable: "Not available",
  statLabels: {
    spotsLeft: "Spots left",
    teams: "Teams registered",
    prizePool: "Prize pool",
    duration: "Of hacking",
  },
  durationHours: 30, // TODO: confirm
  durationSuffix: " hrs",
};

export const about = {
  eyebrow: "The event",
  title: "About the hackathon",
  paragraphs: [
    "PixelForge is a student-run hackathon for people who love making and breaking games. Bring a team, pick a track and ship something playable before the clock runs out.", // TODO: confirm
    "Mentors from studios and the developer community are on the floor throughout, so first-timers are as welcome as seasoned jammers.", // TODO: confirm
  ],
  bullets: [
    "Mentors on the floor from start to finish", // TODO: confirm
    "Meals, snacks and a place to rest included", // TODO: confirm
    "Open to every branch, year and skill level", // TODO: confirm
  ],
  imageLabel: "Event photo", // TODO: confirm, replace the placeholder with a real image
};

export const sectionHeadings = {
  tracks: {
    eyebrow: "Choose your path",
    title: "Tracks",
    subtitle: "Pick one lane and go deep.",
  },
  timeline: {
    eyebrow: "Schedule",
    title: "Timeline",
    subtitle: "Two days, start to finish.",
  },
  prizes: {
    eyebrow: "Rewards",
    title: "Prizes",
    subtitle: "Cash, goodies and bragging rights.",
  },
  sponsors: {
    eyebrow: "Backed by",
    title: "Sponsors",
    subtitle: "The people making it happen.",
  },
  faq: {
    eyebrow: "Good to know",
    title: "FAQ",
    subtitle: "Everything you wanted to ask.",
  },
};

export const trackCardCta = "Learn more";

export const dayLabels = [
  "Day 1 · Saturday, 30 January", // TODO: confirm
  "Day 2 · Sunday, 31 January", // TODO: confirm
];

export const boot = {
  label: "Loading",
  init: "> initializing arena...",
  tracks: "> tracks loaded",
  prizePool: "> prize pool",
  slots: "> slots remaining",
  currency: "Rs ",
  pending: "--",
  skip: "Skip",
};

export const specialPrizesLabel = "Special category prizes";

export const sponsorTierLabels = {
  title: "Title sponsor",
  gold: "Gold",
  silver: "Silver",
  partner: "Partners",
};

export const cta = {
  title: "Ready to press start?",
  description: "Spots are limited. Lock in your team before they fill up.",
  button: "Register now",
  spotsLeft: "spots left",
  closes: "Registration closes",
  closedDescription: "This year's teams are locked in. See you at the event.",
  unavailable: "Live availability is unavailable right now",
  statsLoading: "Checking availability",
};

export const footer = {
  navLabel: "Footer",
  socialLabel: "Social media",
  note: "Made by students, for students.",
  copyright: "© 2027 PixelForge. All rights reserved.", // TODO: confirm
  columns: [
    {
      title: "Explore",
      links: [
        { label: "About", href: "#about" },
        { label: "Tracks", href: "#tracks" },
        { label: "Timeline", href: "#timeline" },
      ],
    },
    {
      title: "Event",
      links: [
        { label: "Prizes", href: "#prizes" },
        { label: "Sponsors", href: "#sponsors" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Get involved",
      links: [
        { label: "Register", href: "/register" },
        { label: "Email us", href: "mailto:hello@example.com" }, // TODO: confirm
        { label: "Back to top", href: "#home" },
      ],
    },
  ],
  // TODO: confirm every social URL
  socials: [
    { id: "instagram", label: "Instagram", href: "https://instagram.com" },
    { id: "discord", label: "Discord", href: "https://discord.com" },
    { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
    { id: "github", label: "GitHub", href: "https://github.com" },
  ],
};

export const tracks: Track[] = [
  {
    id: "game-dev",
    title: "Game Dev",
    tagline: "Make it fun in 30 hours.",
    description:
      "Build an original game in any engine or from scratch. Tight mechanics and a playable loop matter more than scope.",
    icon: "Gamepad2",
    accent: "accent",
  },
  {
    id: "ai-in-games",
    title: "AI in Games",
    tagline: "Smarter worlds, smarter foes.",
    description:
      "Use AI to drive NPC behaviour, procedural content, adaptive difficulty or new kinds of play.",
    icon: "Bot",
    accent: "accent",
  },
  {
    id: "web3-gaming",
    title: "Web3 Gaming",
    tagline: "Players own the loot.",
    description:
      "Experiment with on-chain assets, player-owned economies or decentralised multiplayer. Testnets only.",
    icon: "Blocks",
    accent: "accent",
  },
  {
    id: "open-innovation",
    title: "Open Innovation",
    tagline: "Break the genre.",
    description:
      "Anything play-related: accessibility tools, serious games, hardware controllers or ideas that fit nowhere else.",
    icon: "Lightbulb",
    accent: "accent",
  },
];

// TODO: confirm the whole schedule
export const timeline: TimelineItem[] = [
  {
    day: 1,
    time: "09:00",
    title: "Check-in and breakfast",
    description: "Collect your ID card and kit, then find your team's desk.",
  },
  {
    day: 1,
    time: "10:30",
    title: "Opening ceremony",
    description: "Rules, tracks, judging criteria and sponsor introductions.",
  },
  {
    day: 1,
    time: "11:00",
    title: "Hacking begins",
    description: "The clock starts. Commit early, commit often.",
  },
  {
    day: 1,
    time: "18:00",
    title: "Mentor round",
    description: "Mentors visit each team to review scope and unblock you.",
  },
  {
    day: 2,
    time: "00:00",
    title: "Midnight mini-games",
    description: "Optional tournament and snacks to keep the energy up.",
  },
  {
    day: 2,
    time: "17:00",
    title: "Code freeze and submission",
    description: "Upload your build, repository link and a short demo video.",
  },
  {
    day: 2,
    time: "18:00",
    title: "Demos and judging",
    description: "Every team gets a short slot to demo a live, playable build.",
  },
  {
    day: 2,
    time: "21:00",
    title: "Awards and closing",
    description: "Winners announced, photos taken, everyone finally sleeps.",
  },
];

export const prizes: Prize[] = [
  {
    rank: "1st Place",
    amount: 75000, // TODO: confirm
    perks: ["Winner's trophy", "Internship interviews", "Sponsor goodie kits"], // TODO: confirm
    highlight: true,
  },
  {
    rank: "2nd Place",
    amount: 45000, // TODO: confirm
    perks: ["Runner-up trophy", "Sponsor goodie kits"], // TODO: confirm
    highlight: false,
  },
  {
    rank: "3rd Place",
    amount: 25000, // TODO: confirm
    perks: ["Certificate of merit", "Sponsor goodie kits"], // TODO: confirm
    highlight: false,
  },
];

export const specialPrizes: Prize[] = [
  {
    rank: "Best Game Art",
    amount: 10000, // TODO: confirm
    perks: ["Certificate"], // TODO: confirm
    highlight: false,
  },
  {
    rank: "Best First-Year Team",
    amount: 10000, // TODO: confirm
    perks: ["Certificate", "Mentorship session"], // TODO: confirm
    highlight: false,
  },
  {
    rank: "Players' Choice",
    amount: 10000, // TODO: confirm
    perks: ["Certificate"], // TODO: confirm
    highlight: false,
  },
];

// TODO: confirm every sponsor name, tier and URL, and add the logo files
export const sponsors: Sponsor[] = [
  {
    name: "Title Sponsor",
    logo: "/sponsors/title.svg",
    tier: "title",
    url: "https://example.com",
  },
  {
    name: "Gold Sponsor One",
    logo: "/sponsors/gold-1.svg",
    tier: "gold",
    url: "https://example.com",
  },
  {
    name: "Gold Sponsor Two",
    logo: "/sponsors/gold-2.svg",
    tier: "gold",
    url: "https://example.com",
  },
  {
    name: "Silver Sponsor One",
    logo: "/sponsors/silver-1.svg",
    tier: "silver",
    url: "https://example.com",
  },
  {
    name: "Silver Sponsor Two",
    logo: "/sponsors/silver-2.svg",
    tier: "silver",
    url: "https://example.com",
  },
  {
    name: "Community Partner",
    logo: "/sponsors/partner-community.svg",
    tier: "partner",
    url: "https://example.com",
  },
  {
    name: "Media Partner",
    logo: "/sponsors/partner-media.svg",
    tier: "partner",
    url: "https://example.com",
  },
  {
    name: "Food Partner",
    logo: "/sponsors/partner-food.svg",
    tier: "partner",
    url: "https://example.com",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Can I participate solo?",
    answer:
      "Yes. You can register on your own, and we will help you find teammates at check-in if you want them.", // TODO: confirm
  },
  {
    question: "How big can a team be?",
    answer:
      "Up to 4 members. Teams can mix branches, years and colleges.", // TODO: confirm
  },
  {
    question: "Is there a registration fee?",
    answer: "No, participation is free for all college students.", // TODO: confirm
  },
  {
    question: "Do I need to be an experienced game developer?",
    answer:
      "Not at all. Beginners are welcome, and mentors are available throughout the event.", // TODO: confirm
  },
  {
    question: "What should I bring?",
    answer:
      "Your laptop and charger, a valid college ID, any controllers or hardware you plan to use, and an extension board if you have one.", // TODO: confirm
  },
  {
    question: "Will food be provided?",
    answer:
      "Yes. Meals, snacks and drinks are covered on both days, with vegetarian options.", // TODO: confirm
  },
  {
    question: "Is accommodation available?",
    answer:
      "Rest areas are available on campus overnight. Hostel accommodation for outstation participants is limited, so ask us early.", // TODO: confirm
  },
  {
    question: "How are projects judged?",
    answer:
      "On gameplay and fun, originality, technical execution, art and polish, and the quality of your demo.", // TODO: confirm
  },
];

export const navLinks: NavLink[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "tracks", label: "Tracks", href: "#tracks" },
  { id: "timeline", label: "Timeline", href: "#timeline" },
  { id: "prizes", label: "Prizes", href: "#prizes" },
  { id: "sponsors", label: "Sponsors", href: "#sponsors" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

// The header omits Sponsors; remove the filter to show it there too.
export const headerLinks = navLinks.filter((link) => link.id !== "sponsors");

export const nav = {
  label: "Main",
  menuLabel: "Menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
};

// TODO: confirm the route with the backend developer; /register does not exist yet
export const registerLink: NavLink = {
  id: "register",
  label: "Register",
  href: "/register",
};

export const classicPath = "/classic";

export const world = {
  loading: "Loading the island...",
  skipToClassic: "Skip to classic site",
  moveHint: "move",
  runHint: "SHIFT to run",
  interactKey: "E",
  panelPlaceholder: "Panel content arrives in the next phase.",
  closePanel: "Close",
  day: "Day",
  fullSchedule: "Full schedule",
  minimapLabel: "Map of the island",
};

export const registrationClosedLabel = "Registrations closed";

export const skipLinkLabel = "Skip to content";

export const prizePool = [...prizes, ...specialPrizes].reduce(
  (total, prize) => total + prize.amount,
  0,
);
