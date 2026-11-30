import { cache } from "react";
import { unstable_rethrow } from "next/navigation";
import { readStats, unknownStats, type LiveStats } from "./live-stats";
import { getStats } from "./mock-data";

// cache: one call per request, so every part of the page agrees.
export const loadStats = cache(async (): Promise<LiveStats> => {
  try {
    return readStats(await getStats());
  } catch (error) {
    // Lets Next's own prerender signals through.
    unstable_rethrow(error);
    console.error("getStats failed", error);
    return unknownStats;
  }
});
