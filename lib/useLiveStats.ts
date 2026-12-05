import { useEffect, useState } from "react";
import { readStats, unknownStats, type LiveStats } from "./live-stats";
import { getStats } from "./mock-data";

/** The browser's view of the live numbers. Null while they load. */
export function useLiveStats() {
  const [stats, setStats] = useState<LiveStats | null>(null);

  useEffect(() => {
    let current = true;
    getStats()
      .then(readStats)
      .catch((error: unknown) => {
        console.error("getStats failed", error);
        return unknownStats;
      })
      .then((next) => {
        if (current) setStats(next);
      });
    return () => {
      current = false;
    };
  }, []);

  return stats;
}
