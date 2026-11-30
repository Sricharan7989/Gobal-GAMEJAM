import type { EventStats } from "./types";

/** Live data with anything missing or malformed reduced to null. */
export type LiveStats = {
  [Key in keyof EventStats]: EventStats[Key] | null;
};

export const unknownStats: LiveStats = {
  spotsTotal: null,
  spotsLeft: null,
  teamsRegistered: null,
  registrationOpen: null,
  closesAt: null,
};

const count = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : null;

export function readStats(stats: EventStats): LiveStats {
  return {
    spotsTotal: count(stats.spotsTotal),
    spotsLeft: count(stats.spotsLeft),
    teamsRegistered: count(stats.teamsRegistered),
    registrationOpen:
      typeof stats.registrationOpen === "boolean"
        ? stats.registrationOpen
        : null,
    closesAt: Number.isNaN(Date.parse(stats.closesAt)) ? null : stats.closesAt,
  };
}
