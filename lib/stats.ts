import { cacheLife } from "next/cache";
import { readStats, unknownStats, type LiveStats } from "./live-stats";
import { getStats } from "./mock-data";

// Cached so the numbers are part of the prerendered HTML: /classic then shows
// them, and the right register state, without running any JavaScript.
export async function loadStats(): Promise<LiveStats> {
  "use cache";
  cacheLife("minutes");
  try {
    return readStats(await getStats());
  } catch (error) {
    console.error("getStats failed", error);
    return unknownStats;
  }
}
