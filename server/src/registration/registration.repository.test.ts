import { describe, expect, it, vi } from "vitest";
import { PostgresRegistrationRepository } from "./registration.repository.js";
import type { RegistrationInput } from "./validation.js";

const input: RegistrationInput = {
  teamName: "Pixel Pioneers",
  trackId: "game-dev",
  lead: { fullName: "Lead", primaryCollegeId: "CSE-001", collegeName: "College A", branch: "CSE", yearOfStudy: 3, whatsappNumber: "+919876543210", email: "lead@example.com" },
  members: [],
  consent: true,
};

describe("PostgresRegistrationRepository", () => {
  it("creates a team and participants in one transaction", async () => {
    const client = { query: vi.fn(), release: vi.fn() };
    client.query
      .mockResolvedValueOnce({})
      .mockResolvedValueOnce({ rows: [{ registration_open: true }] })
      .mockResolvedValueOnce({ rows: [{ id: "team-id" }] })
      .mockResolvedValueOnce({})
      .mockResolvedValueOnce({});
    const pool = { connect: vi.fn().mockResolvedValue(client) };

    const result = await new PostgresRegistrationRepository(pool as never).createTeam(input);

    expect(result.teamCode).toMatch(/^GGJ-[A-F0-9]{8}$/);
    expect(client.query).toHaveBeenCalledWith("BEGIN");
    expect(client.query).toHaveBeenCalledWith("COMMIT");
    expect(client.release).toHaveBeenCalled();
  });

  it("rolls back when a participant insert fails", async () => {
    const client = { query: vi.fn(), release: vi.fn() };
    client.query.mockResolvedValueOnce({}).mockResolvedValueOnce({ rows: [{ id: "team-id" }] }).mockRejectedValueOnce(new Error("duplicate"));
    const pool = { connect: vi.fn().mockResolvedValue(client) };

    await expect(new PostgresRegistrationRepository(pool as never).createTeam(input)).rejects.toThrow("duplicate");
    expect(client.query).toHaveBeenCalledWith("ROLLBACK");
    expect(client.release).toHaveBeenCalled();
  });
});
