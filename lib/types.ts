/*
 * SHARED CONTRACT between frontend and backend.
 *
 * This file must not be changed by one side alone. Both sides compile against
 * these types, so agree on every edit with the other developer first.
 *
 * Types only: no logic, and no imports from app code.
 */

// Content types (frontend only)

export interface Track {
  id: string;
  title: string;
  tagline: string;
  description: string;
  /** lucide-react icon name, e.g. "Gamepad2" */
  icon: string;
  /** design token name, e.g. "accent" */
  accent: string;
}

export interface TimelineItem {
  id: string;
  /** 1-based event day */
  day: number;
  /** 24-hour "HH:mm", IST */
  time: string;
  title: string;
  description: string;
}

export interface Prize {
  /** display label, e.g. "1st Place" or "Best Pixel Art" */
  rank: string;
  /** whole rupees, unformatted */
  amount: number;
  perks: string[];
  highlight: boolean;
}

export interface Sponsor {
  name: string;
  /** path under /public */
  logo: string;
  tier: "title" | "gold" | "silver" | "partner";
  url: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AboutBlock {
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  /** path under /public */
  photo?: string;
  socials?: { id: string; label: string; href: string }[];
}

export interface NavLink {
  label: string;
  href: string;
  id: string;
}

/** The station panels. A misspelt key is a compile error. */
export type PanelKey =
  "register" | "about" | "tracks" | "timeline" | "prizes" | "faq" | "team";

// Live data (backend will provide this)

export type RegistrationStatus = "coming_soon" | "open" | "closed";

export interface EventStats {
  /** False only for real sign-up data. Counts are hidden otherwise. */
  isMockData: boolean;
  spotsTotal: number;
  spotsLeft: number;
  teamsRegistered: number;
  registrationOpen: boolean;
  registrationStatus: RegistrationStatus;
  /** ISO 8601 string with timezone offset */
  closesAt: string;
}

// Registration (backend owns, frontend only links to it)

export type RegistrationResult =
  { ok: true; teamCode: string } | { ok: false; error: string };
