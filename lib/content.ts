import type {
  AboutBlock,
  FaqItem,
  NavLink,
  PanelKey,
  Prize,
  Sponsor,
  TeamMember,
  TimelineItem,
  Track,
} from "./types";
import type { StationId } from "./world-config";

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

export const about: AboutBlock & { eyebrow: string; imageLabel: string } = {
  eyebrow: "The event",
  heading: "About the hackathon", // TODO: confirm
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
    tagline: "Make it fun in 30 hours.", // TODO: confirm
    description:
      "Build an original game in any engine or from scratch. Tight mechanics and a playable loop matter more than scope.",
    icon: "Gamepad2",
    accent: "accent",
  },
  {
    id: "ai-in-games",
    title: "AI in Games",
    tagline: "Smarter worlds, smarter foes.", // TODO: confirm
    description:
      "Use AI to drive NPC behaviour, procedural content, adaptive difficulty or new kinds of play.",
    icon: "Bot",
    accent: "accent",
  },
  {
    id: "web3-gaming",
    title: "Web3 Gaming",
    tagline: "Players own the loot.", // TODO: confirm
    description:
      "Experiment with on-chain assets, player-owned economies or decentralised multiplayer. Testnets only.",
    icon: "Blocks",
    accent: "accent",
  },
  {
    id: "open-innovation",
    title: "Open Innovation",
    tagline: "Break the genre.", // TODO: confirm
    description:
      "Anything play-related: accessibility tools, serious games, hardware controllers or ideas that fit nowhere else.",
    icon: "Lightbulb",
    accent: "accent",
  },
];

// TODO: confirm the whole schedule
export const timeline: TimelineItem[] = [
  {
    id: "check-in",
    day: 1,
    time: "09:00", // TODO: confirm
    title: "Check-in and breakfast",
    description: "Collect your ID card and kit, then find your team's desk.",
  },
  {
    id: "opening",
    day: 1,
    time: "10:30", // TODO: confirm
    title: "Opening ceremony",
    description: "Rules, tracks, judging criteria and sponsor introductions.",
  },
  {
    id: "hacking",
    day: 1,
    time: "11:00", // TODO: confirm
    title: "Hacking begins",
    description: "The clock starts. Commit early, commit often.",
  },
  {
    id: "mentor-round",
    day: 1,
    time: "18:00", // TODO: confirm
    title: "Mentor round",
    description: "Mentors visit each team to review scope and unblock you.",
  },
  {
    id: "midnight-games",
    day: 2,
    time: "00:00", // TODO: confirm
    title: "Midnight mini-games",
    description: "Optional tournament and snacks to keep the energy up.",
  },
  {
    id: "code-freeze",
    day: 2,
    time: "17:00", // TODO: confirm
    title: "Code freeze and submission",
    description: "Upload your build, repository link and a short demo video.",
  },
  {
    id: "demos",
    day: 2,
    time: "18:00", // TODO: confirm
    title: "Demos and judging",
    description: "Every team gets a short slot to demo a live, playable build.",
  },
  {
    id: "awards",
    day: 2,
    time: "21:00", // TODO: confirm
    title: "Awards and closing",
    description: "Winners announced, photos taken, everyone finally sleeps.",
  },
];

export const prizes: Prize[] = [
  {
    rank: "1st Place", // TODO: confirm
    amount: 75000, // TODO: confirm
    perks: ["Winner's trophy", "Internship interviews", "Sponsor goodie kits"], // TODO: confirm
    highlight: true,
  },
  {
    rank: "2nd Place", // TODO: confirm
    amount: 45000, // TODO: confirm
    perks: ["Runner-up trophy", "Sponsor goodie kits"], // TODO: confirm
    highlight: false,
  },
  {
    rank: "3rd Place", // TODO: confirm
    amount: 25000, // TODO: confirm
    perks: ["Certificate of merit", "Sponsor goodie kits"], // TODO: confirm
    highlight: false,
  },
];

export const specialPrizes: Prize[] = [
  {
    rank: "Best Game Art", // TODO: confirm
    amount: 10000, // TODO: confirm
    perks: ["Certificate"], // TODO: confirm
    highlight: false,
  },
  {
    rank: "Best First-Year Team", // TODO: confirm
    amount: 10000, // TODO: confirm
    perks: ["Certificate", "Mentorship session"], // TODO: confirm
    highlight: false,
  },
  {
    rank: "Players' Choice", // TODO: confirm
    amount: 10000, // TODO: confirm
    perks: ["Certificate"], // TODO: confirm
    highlight: false,
  },
];

// TODO: confirm every sponsor name, tier and URL, and add the logo files
export const sponsors: Sponsor[] = [
  {
    name: "Title Sponsor", // TODO: confirm
    logo: "/sponsors/title.svg",
    tier: "title",
    url: "https://example.com",
  },
  {
    name: "Gold Sponsor One", // TODO: confirm
    logo: "/sponsors/gold-1.svg",
    tier: "gold",
    url: "https://example.com",
  },
  {
    name: "Gold Sponsor Two", // TODO: confirm
    logo: "/sponsors/gold-2.svg",
    tier: "gold",
    url: "https://example.com",
  },
  {
    name: "Silver Sponsor One", // TODO: confirm
    logo: "/sponsors/silver-1.svg",
    tier: "silver",
    url: "https://example.com",
  },
  {
    name: "Silver Sponsor Two", // TODO: confirm
    logo: "/sponsors/silver-2.svg",
    tier: "silver",
    url: "https://example.com",
  },
  {
    name: "Community Partner", // TODO: confirm
    logo: "/sponsors/partner-community.svg",
    tier: "partner",
    url: "https://example.com",
  },
  {
    name: "Media Partner", // TODO: confirm
    logo: "/sponsors/partner-media.svg",
    tier: "partner",
    url: "https://example.com",
  },
  {
    name: "Food Partner", // TODO: confirm
    logo: "/sponsors/partner-food.svg",
    tier: "partner",
    url: "https://example.com",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "solo",
    question: "Can I participate solo?",
    answer:
      "Yes. You can register on your own, and we will help you find teammates at check-in if you want them.", // TODO: confirm
  },
  {
    id: "team-size",
    question: "How big can a team be?",
    answer:
      "Up to 4 members. Teams can mix branches, years and colleges.", // TODO: confirm
  },
  {
    id: "fee",
    question: "Is there a registration fee?",
    answer: "No, participation is free for all college students.", // TODO: confirm
  },
  {
    id: "skill",
    question: "Do I need to be an experienced game developer?",
    answer:
      "Not at all. Beginners are welcome, and mentors are available throughout the event.", // TODO: confirm
  },
  {
    id: "bring",
    question: "What should I bring?",
    answer:
      "Your laptop and charger, a valid college ID, any controllers or hardware you plan to use, and an extension board if you have one.", // TODO: confirm
  },
  {
    id: "food",
    question: "Will food be provided?",
    answer:
      "Yes. Meals, snacks and drinks are covered on both days, with vegetarian options.", // TODO: confirm
  },
  {
    id: "stay",
    question: "Is accommodation available?",
    answer:
      "Rest areas are available on campus overnight. Hostel accommodation for outstation participants is limited, so ask us early.", // TODO: confirm
  },
  {
    id: "judging",
    question: "How are projects judged?",
    answer:
      "On gameplay and fun, originality, technical execution, art and polish, and the quality of your demo.", // TODO: confirm
  },
];

// Most senior first: the first entry's soldier stands nearest the throne.
// Add or remove an entry and the honour guard in the avenue follows.
export const team: TeamMember[] = [
  {
    id: "organizer-1",
    name: "Organizer One", // TODO: confirm
    role: "Event Lead", // TODO: confirm
    socials: [
      { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }, // TODO: confirm
    ],
  },
  {
    id: "organizer-2",
    name: "Organizer Two", // TODO: confirm
    role: "Co-Lead", // TODO: confirm
    socials: [
      { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }, // TODO: confirm
    ],
  },
  {
    id: "organizer-3",
    name: "Organizer Three", // TODO: confirm
    role: "Tech Lead", // TODO: confirm
    socials: [
      { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }, // TODO: confirm
    ],
  },
  {
    id: "organizer-4",
    name: "Organizer Four", // TODO: confirm
    role: "Design Lead", // TODO: confirm
    socials: [
      { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }, // TODO: confirm
    ],
  },
  {
    id: "organizer-5",
    name: "Organizer Five", // TODO: confirm
    role: "Sponsorship Lead", // TODO: confirm
    socials: [
      { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }, // TODO: confirm
    ],
  },
  {
    id: "organizer-6",
    name: "Organizer Six", // TODO: confirm
    role: "Operations Lead", // TODO: confirm
    socials: [
      { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }, // TODO: confirm
    ],
  },
  {
    id: "organizer-7",
    name: "Organizer Seven", // TODO: confirm
    role: "Outreach Lead", // TODO: confirm
    socials: [
      { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }, // TODO: confirm
    ],
  },
  {
    id: "organizer-8",
    name: "Organizer Eight", // TODO: confirm
    role: "Community Lead", // TODO: confirm
    socials: [
      { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }, // TODO: confirm
    ],
  },
];

export const teamSection = {
  eyebrow: "The council",
  title: "Meet the organizers",
  subtitle: "The people running the event.", // TODO: confirm
  /** {name} is replaced with the member's name. */
  photoAlt: "Photo of {name}",
  fullCouncil: "Full council",
};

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
  /** {percent} is replaced with the load progress. */
  loadingPercent: "{percent}%",
  skipToClassic: "Skip to classic site",
  moveHint: "move",
  runHint: "SHIFT to run",
  pathHint: "follow the path",
  /** {key} is replaced with the interact key. */
  interactHint: "press {key}",
  /** {found} and {total} are replaced with station counts. */
  discovered: "{found} / {total} discovered",
  interactKey: "E",
  moveKeys: { up: "W", left: "A", down: "S", right: "D" },
  day: "Day",
  fullSchedule: "Full schedule",
  minimapLabel: "Map of the island",
  visited: "visited",
};

export const controlsCard = {
  title: "Controls",
  button: "Show controls (H)",
  or: "or",
  /** Each row's key groups are alternatives. "click" is drawn as a mouse. */
  rows: [
    { action: "move", keys: [["W", "A", "S", "D"], ["←", "↑", "↓", "→"]] },
    { action: "run", keys: [["SHIFT"]] },
    { action: "roll", keys: [["SPACE"]] },
    { action: "attack", keys: [["F"], ["click"]] },
    { action: "punch", keys: [["Q"]] },
    { action: "interact", keys: [["E"]] },
    { action: "close", keys: [["ESC"]] },
  ],
};

export const stationLabels: Record<StationId, string> = {
  throne: "THE THRONE",
  noticeboard: "NOTICEBOARD",
  banners: "THE TRACKS",
  well: "THE WELL",
  prizeVault: "PRIZE VAULT",
  lanternPath: "LANTERN PATH",
  avenue: "THE COUNCIL",
};

export const stationSubtitles: Record<StationId, string> = {
  throne: "Claim your place",
  noticeboard: "About the event",
  banners: "Choose your track",
  well: "Questions answered",
  prizeVault: "What you can win",
  lanternPath: "The schedule",
  avenue: "Meet the organizers",
};

export const hud = { register: "REGISTER" };

export const panels = {
  close: "Close panel",
  titles: {
    register: "The throne is yours",
    about: about.heading,
    tracks: sectionHeadings.tracks.title,
    timeline: sectionHeadings.timeline.title,
    prizes: sectionHeadings.prizes.title,
    faq: sectionHeadings.faq.title,
    team: teamSection.title,
  } satisfies Record<PanelKey, string>,
};

export const registerPanel = {
  eyebrow: "You reached the throne",
  headline: "Your seat is waiting.", // TODO: confirm
  pitch: "Bring up to three friends, ship a playable game in 30 hours and play for the prize pool.", // TODO: confirm
  /** {left} and {total} are replaced with live numbers. */
  slots: "{left} of {total} slots left",
  slotsUnavailable: "Live availability is unavailable right now",
  progressLabel: "Slots claimed",
  closes: "Registration closes",
  button: "CLAIM YOUR PLACE",
  closedTitle: "Registrations closed",
  closedBody: cta.closedDescription,
};

export const siteMeta = {
  title: "Gaming Hackathon", // TODO: confirm
  description: "A college gaming hackathon.", // TODO: confirm
};

export const registrationSoon = {
  title: "REGISTRATIONS OPEN SOON",
  line: "Registrations open soon",
  subtitle: "Sign-ups aren't live yet. Check back shortly.",
  close: "Close",
};

export const registrationClosedLabel = "Registrations closed";

interface CreditLink {
  label: string;
  url: string;
}

interface AssetCredit {
  works: string;
  author: string;
  url: string;
  licence?: CreditLink;
}

/**
 * Shown on /classic and in the 3D About panel. CREDITS.md has the full table;
 * name a licence here only once it is confirmed there.
 */
export const assetCredits: { heading: string; entries: AssetCredit[] } = {
  heading: "3D assets",
  entries: [
    {
      works: "Characters",
      author: "Quaternius",
      url: "https://quaternius.com/packs/rpgcharacters.html",
      licence: {
        label: "CC0",
        url: "https://creativecommons.org/publicdomain/zero/1.0/",
      },
    },
    {
      works: "Banner, Chest, Well, Pine Trees",
      author: "Quaternius",
      url: "https://quaternius.com",
    },
    {
      works: "Crown",
      author: "Poly by Google",
      url: "https://poly.pizza/m/0seQ0mn72s5",
    },
    {
      works: "Rock",
      author: "Poly by Google",
      url: "https://poly.pizza/m/dmRuyy1VXEv",
    },
    {
      works: "Park Info Board",
      author: "J-Toastie",
      url: "https://poly.pizza/m/KUjDbhPG3K",
    },
    {
      works: "Dwarven kit, Suit of Armour, Tome Altar, Crypt Iron Gate (adapted)",
      author: "vinish.dev",
      url: "https://vinish.dev/free-3d-models/",
      licence: {
        label: "CC BY 4.0",
        url: "https://creativecommons.org/licenses/by/4.0/",
      },
    },
  ],
};

export const skipLinkLabel = "Skip to content";

export const prizePool = [...prizes, ...specialPrizes].reduce(
  (total, prize) => total + prize.amount,
  0,
);
