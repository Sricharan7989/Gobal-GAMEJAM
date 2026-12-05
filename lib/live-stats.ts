import type { EventStats, RegistrationStatus } from "./types";

/** Numbers that come from real sign-ups. Each is null when unknown. */
export interface RegistrationFigures {
  spotsTotal: number | null;
  spotsLeft: number | null;
  teamsRegistered: number | null;
  /** ISO 8601 */
  closesAt: string | null;
}

/** Figures exist only while registration is open: nothing else can print one. */
export type LiveStats =
  | { status: "open"; figures: RegistrationFigures }
  | { status: Exclude<RegistrationStatus, "open">; figures: null };

const noFigures: RegistrationFigures = {
  spotsTotal: null,
  spotsLeft: null,
  teamsRegistered: null,
  closesAt: null,
};

/** An unreadable status counts as open: the register route has the final say. */
export const unknownStats: LiveStats = { status: "open", figures: noFigures };

const STATUSES: RegistrationStatus[] = ["coming_soon", "open", "closed"];

const count = (value: unknown) =>
  typeof value === "number" && Number.isInteger(value) && value >= 0
    ? value
    : null;

const date = (value: unknown) =>
  typeof value === "string" && !Number.isNaN(Date.parse(value)) ? value : null;

function readFigures(stats: EventStats): RegistrationFigures {
  // Only an explicit false is trusted: a source that says nothing is not.
  if (stats.isMockData !== false) return noFigures;
  return {
    // An event with no places is a missing value, not a fact.
    spotsTotal: count(stats.spotsTotal) || null,
    spotsLeft: count(stats.spotsLeft),
    teamsRegistered: count(stats.teamsRegistered),
    closesAt: date(stats.closesAt),
  };
}

/** The only way from raw stats to the page. */
export function readStats(stats: EventStats | null | undefined): LiveStats {
  if (!stats) return unknownStats;
  const status =
    STATUSES.find((known) => known === stats.registrationStatus) ??
    (stats.registrationOpen === false ? "closed" : "open");
  return status === "open"
    ? { status, figures: readFigures(stats) }
    : { status, figures: null };
}
