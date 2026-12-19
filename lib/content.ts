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
  name: "Global Game Jam 2027",
  college: "Indian Institute of Information Technology, Sri City",
  city: "Sri City, Andhra Pradesh",
  dates: "Workshop: 22 January / Main jam: 29-31 January 2027",
  venue: "IIIT Sri City",
  contactEmail: "iota@iiits.in",
};

export const hero = {
  eyebrow: "48-hour game jam / 29-31 January 2027",
  headline: "Make a game. Find your people. Play together.",
  subheadline: "A Global Game Jam gathering hosted by IIIT Sri City, with a workshop on 22 January.",
  primaryCta: "Start your registration",
  secondaryCta: "Explore areas",
  scrollCue: "Scroll",
  statLabels: {
    location: "Location",
    workshopDate: "Workshop date",
  },
  workshopDate: "22 Jan 2027",
};

export const about: AboutBlock & { eyebrow: string; imageLabel: string } = {
  eyebrow: "The event",
  heading: "A jam built around making and sharing",
  paragraphs: [
    "Global Game Jam is a worldwide game-making event where people come together to turn a shared creative prompt into playable experiences. The Sri City jam welcomes participants from different colleges and backgrounds.",
    "The event is hosted by IOTA, the student-driven projects club at the Indian Institute of Information Technology, Sri City. IIIT Sri City is an Institute of National Importance in Andhra Pradesh, near Chennai. IOTA explores game development, data science, machine learning, blockchain and Web3, and cybersecurity.",
  ],
  bullets: [
    "Pre-event workshop: 22 January 2027",
    "Main Global Game Jam: 29-31 January 2027",
    "Intercollege teams of 1-4 participants, including solo jammers",
  ],
  imageLabel: "Event photos will be shared closer to the jam",
};

export const sectionHeadings = {
  tracks: {
    eyebrow: "IOTA's project domains",
    title: "Areas to explore",
    subtitle: "These are interests of the host club, not required jam tracks. Bring any idea that fits the Global Game Jam prompt.",
  },
  timeline: {
    eyebrow: "Schedule",
    title: "Timeline",
    subtitle: "Workshop and main jam dates are confirmed; session timings will be announced.",
  },
  prizes: {
    eyebrow: "Rewards",
    title: "Prizes",
    subtitle: "Current prize details are placeholders and will be updated when awards are confirmed.",
  },
  sponsors: {
    eyebrow: "Partnerships",
    title: "Sponsors",
    subtitle: "Sponsor names and logos are placeholders until partner details are confirmed.",
  },
  faq: {
    eyebrow: "Good to know",
    title: "FAQ",
    subtitle: "Everything you wanted to ask.",
  },
};

export const trackCardCta = "IOTA area of interest";

export const dayLabels = [
  "Pre-event workshop / 22 January 2027",
  "Main jam begins / 29 January 2027",
  "Main jam / 30-31 January 2027",
];

export const boot = {
  label: "Loading",
  init: "> initializing arena...",
  tracks: "> tracks loaded",
  location: "> location",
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
  description: "Save your team details here, then complete registration on the official Global Game Jam site.",
  button: "Register now",
};

export const footer = {
  navLabel: "Footer",
  socialLabel: "Social media",
  note: "Hosted by IOTA at IIIT Sri City.",
  copyright: "© 2027 Global Game Jam. All rights reserved.",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "About", href: "#about" },
        { label: "Explore areas", href: "#tracks" },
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
        { label: "Register your team", href: "/register" },
        { label: "Email us", href: "mailto:iota@iiits.in" },
        { label: "Back to top", href: "#home" },
      ],
    },
  ],
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/iota_iiits/" },
    { id: "discord", label: "Discord", href: "https://discord.gg/vxtKyV6rn" },
    { id: "linkedin", label: "LinkedIn", href: "https://in.linkedin.com/company/iota-iiits" },
    { id: "github", label: "GitHub", href: "https://github.com/Project-Club-IIITS" },
  ],
};

export const tracks: Track[] = [
  {
    id: "game-dev",
    title: "Game Dev",
    tagline: "Design playful experiences.",
    description:
      "IOTA explores game development and the craft of making interactive experiences.",
    icon: "Gamepad2",
    accent: "accent",
  },
  {
    id: "data-ml",
    title: "Data science & machine learning",
    tagline: "Explore patterns and intelligent systems.",
    description:
      "Data science and machine learning are among IOTA's areas of interest and project work.",
    icon: "Bot",
    accent: "accent",
  },
  {
    id: "blockchain-web3",
    title: "Blockchain & Web3",
    tagline: "Explore decentralized technologies.",
    description:
      "Blockchain and Web3 are part of the club's broader technology interests.",
    icon: "Blocks",
    accent: "accent",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    tagline: "Think about safer digital worlds.",
    description:
      "Cybersecurity is another area explored by the IOTA projects community.",
    icon: "Lightbulb",
    accent: "accent",
  },
];

export const timeline: TimelineItem[] = [
  {
    id: "workshop",
    day: 1,
    time: "",
    title: "Pre-event workshop",
    description: "Join us at IIIT Sri City on 22 January. Session details will be announced.",
  },
  {
    id: "jam-opening",
    day: 2,
    time: "",
    title: "Main jam opens",
    description: "The main Global Game Jam runs from 29 to 31 January at IIIT Sri City. Exact session timings will follow.",
  },
  {
    id: "jam-days",
    day: 3,
    time: "",
    title: "Create, play and share",
    description: "Continue making and sharing games through 31 January. The detailed schedule will be published closer to the event.",
  },
];

export const prizes: Prize[] = [
  {
    rank: "1st Place",
    amount: 75000,
    perks: ["Winner's trophy", "Internship interviews", "Sponsor goodie kits"],
    highlight: true,
  },
  {
    rank: "2nd Place",
    amount: 45000,
    perks: ["Runner-up trophy", "Sponsor goodie kits"],
    highlight: false,
  },
  {
    rank: "3rd Place",
    amount: 25000,
    perks: ["Certificate of merit", "Sponsor goodie kits"],
    highlight: false,
  },
];

export const specialPrizes: Prize[] = [
  {
    rank: "Best Game Art",
    amount: 10000,
    perks: ["Certificate"],
    highlight: false,
  },
  {
    rank: "Best First-Year Team",
    amount: 10000,
    perks: ["Certificate", "Mentorship session"],
    highlight: false,
  },
  {
    rank: "Players' Choice",
    amount: 10000,
    perks: ["Certificate"],
    highlight: false,
  },
];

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
    id: "solo",
    question: "Can I participate solo?",
    answer:
      "Yes. Solo teams are allowed; you can register with one participant.",
  },
  {
    id: "team-size",
    question: "How big can a team be?",
    answer:
      "Teams can have 1 to 4 members. Solo teams are allowed, and members can come from different colleges.",
  },
  {
    id: "one-team",
    question: "Can a participant join more than one team?",
    answer:
      "No. Each participant can register with one team only. Use a unique email address for each member.",
  },
  {
    id: "unique-team-name",
    question: "Does each team need a unique name?",
    answer:
      "Yes. Team names must be unique, and a team can only be registered once on this site.",
  },
  {
    id: "who-can-join",
    question: "Can students from other colleges participate?",
    answer:
      "Yes. This is an intercollege event, and teams may include members from different colleges.",
  },
  {
    id: "register",
    question: "How do I register?",
    answer:
      "The team lead first submits the team details on this site. Then use the provided link to complete registration on the official Global Game Jam site. Both steps are required.",
  },
  {
    id: "dates",
    question: "When are the workshop and main jam?",
    answer:
      "The workshop is on 22 January 2027. The main jam runs from 29 to 31 January 2027 at IIIT Sri City. Session timings will be announced later.",
  },
  {
    id: "skill",
    question: "Do I need to be an experienced game developer?",
    answer:
      "No. Global Game Jam brings people together to learn, experiment, make games, and share ideas. You can contribute with different skills, not only programming.",
  },
  {
    id: "bring",
    question: "What should I bring?",
    answer:
      "Bring a laptop and charger, along with any tools or equipment your team plans to use. The organizers will share a detailed checklist closer to the event.",
  },
  {
    id: "fee",
    question: "Is there a participation fee?",
    answer:
      "Fee details have not been confirmed yet. Contact IOTA at iota@iiits.in for the latest information.",
  },
  {
    id: "food-stay",
    question: "Will meals or accommodation be provided?",
    answer:
      "These arrangements have not been confirmed yet. Please contact IOTA before making travel plans.",
  },
  {
    id: "prizes",
    question: "What can teams win?",
    answer:
      "Prize categories and amounts shown on this site are placeholders. The organizers will confirm the awards later.",
  },
  {
    id: "judging",
    question: "How will games be judged?",
    answer:
      "Judging criteria have not been announced yet. The organizers will share them with the event schedule.",
  },
  {
    id: "privacy",
    question: "Will my registration details be public?",
    answer:
      "No. The public team directory displays team names and member counts only. Personal registration details are restricted to event administrators.",
  },
  {
    id: "venue",
    question: "Where is the event being held?",
    answer:
      "The event is hosted at the Indian Institute of Information Technology, Sri City, Andhra Pradesh.",
  },
];

// The roster is ordered by role seniority; its first member stands nearest the throne.
export const team: TeamMember[] = [
  {
    id: "faculty-mentor",
    name: "Dr. Himangshu Sarma",
    role: "Faculty Mentor",
    socials: [{ id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }],
  },
  {
    id: "club-lead",
    name: "Siddharth K",
    role: "Club Lead",
    socials: [{ id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }],
  },
  {
    id: "club-co-lead",
    name: "Jyothikiran",
    role: "Club Co-Lead",
    socials: [{ id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }],
  },
  {
    id: "sponsorship-lead",
    name: "Sahasra",
    role: "Sponsorship Lead",
    socials: [{ id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }],
  },
  {
    id: "sponsorship-co-lead",
    name: "Satyanarayanan",
    role: "Sponsorship Co-Lead",
    socials: [{ id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }],
  },
  {
    id: "krish",
    name: "Krish",
    role: "Web Lead & Digital Experience",
    socials: [{ id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }],
  },
  {
    id: "sricharan",
    name: "Sricharan",
    role: "Web Lead & AI/ML",
    socials: [{ id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" }],
  },
];

export const teamSection = {
  eyebrow: "The event team",
  title: "Meet the organizers",
  subtitle: "The people bringing Global Game Jam to IIIT Sri City.",
  /** {name} is replaced with the member's name. */
  photoAlt: "Photo of {name}",
  fullCouncil: "Event team",
};

export const navLinks: NavLink[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "tracks", label: "Explore areas", href: "#tracks" },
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

export const registerLink: NavLink = {
  id: "register",
  label: "Register your team",
  href: "/register",
};

export const officialRegistrationUrl =
  "https://globalgamejam.org/jam-sites/2027/ggj27-sri-city-iiit";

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
  noticeboard: "TEAM DIRECTORY",
  banners: "AREAS TO EXPLORE",
  well: "THE WELL",
  prizeVault: "PRIZE VAULT",
  lanternPath: "LANTERN PATH",
  avenue: "IOTA",
};

export const stationSubtitles: Record<StationId, string> = {
  throne: "Claim your place",
  noticeboard: "Browse registered teams",
  banners: "Explore IOTA's project domains",
  well: "Questions answered",
  prizeVault: "Prize announcements",
  lanternPath: "The schedule",
  avenue: "About the organizing club",
};

export const hud = { register: "REGISTER", teams: "TEAMS" };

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
    teams: "Registered teams",
  } satisfies Record<PanelKey, string>,
};

export const registerPanel = {
  eyebrow: "You reached the throne",
  headline: "Your seat is waiting.", 
  pitch: "Register solo or with up to three teammates, then complete your official Global Game Jam registration.",
  button: "CLAIM YOUR PLACE",
};

export const siteMeta = {
  title: "Global Game Jam 2027",
  description: "Join Global Game Jam 2027 at IIIT Sri City. Attend the 22 January workshop and make games together during the 29–31 January jam.",
};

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
