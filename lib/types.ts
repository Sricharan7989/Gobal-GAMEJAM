/*
 * SHARED CONTRACT between frontend and backend.
 * Do not change this file unilaterally: agree on any edit with the other
 * developer first, because both sides compile against these types.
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
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
  id: string;
}

// Live data (backend will provide this)

export interface EventStats {
  spotsTotal: number;
  spotsLeft: number;
  teamsRegistered: number;
  registrationOpen: boolean;
  /** ISO 8601 string with timezone offset */
  closesAt: string;
}

// Registration (backend owns, frontend only references it)

export type RegistrationResult =
  | { ok: true; teamCode: string }
  | { ok: false; error: string };
