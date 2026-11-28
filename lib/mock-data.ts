import type { EventStats } from "./types";

export const mockStats: EventStats = {
  spotsTotal: 200,
  spotsLeft: 64,
  teamsRegistered: 38,
  registrationOpen: true,
  closesAt: "2027-01-15T23:59:00+05:30", // TODO: confirm
};

export async function getStats(): Promise<EventStats> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockStats;
}
