import type { EventStats } from "./types";

const TWO_WEEKS_MS = 14 * 24 * 60 * 60 * 1000;
const DELAY_MS = 300;

// TODO: confirm, every number here is replaced by the real endpoint
// isMockData is typed as literally true: invented numbers cannot be declared real.
export const mockStats: EventStats & { isMockData: true } = {
  isMockData: true,
  spotsTotal: 60,
  spotsLeft: 37,
  teamsRegistered: 23,
  registrationOpen: true,
  // Flip to "open" once /register ships, or "closed" to shut sign-ups.
  registrationStatus: "coming_soon",
  closesAt: new Date(Date.now() + TWO_WEEKS_MS).toISOString(),
};

export async function getStats(): Promise<EventStats> {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
  return mockStats;
}
