import { cache } from "react";
import { unstable_rethrow } from "next/navigation";
import { getStats } from "./mock-data";

/** Live data with anything missing or malformed reduced to null. */
export interface LiveStats {
  spotsLeft: number | null;
  teamsRegistered: number | null;
  registrationOpen: boolean | null;
  closesAt: string | null;
}

const unknown: LiveStats = {
  spotsLeft: null,
  teamsRegistered: null,
  registrationOpen: null,
  closesAt: null,
};

const count = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : null;

// cache: one call per request, so every part of the page agrees.
export const loadStats = cache(async (): Promise<LiveStats> => {
  try {
    const stats = await getStats();
    return {
      spotsLeft: count(stats.spotsLeft),
      teamsRegistered: count(stats.teamsRegistered),
      registrationOpen:
        typeof stats.registrationOpen === "boolean"
          ? stats.registrationOpen
          : null,
      closesAt: Number.isNaN(Date.parse(stats.closesAt))
        ? null
        : stats.closesAt,
    };
  } catch (error) {
    // Lets Next's own prerender signals through.
    unstable_rethrow(error);
    console.error("getStats failed", error);
    return unknown;
  }
});
