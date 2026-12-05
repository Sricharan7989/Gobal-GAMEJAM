import { describe, expect, it, vi } from "vitest";
import { RegistrationService } from "./registration.service.js";

describe("RegistrationService", () => {
  it("validates and stores a team", async () => {
    const repository = { createTeam: vi.fn().mockResolvedValue({ teamCode: "GGJ-1234ABCD" }) };
    const result = await new RegistrationService(repository).registerTeam({
      teamName: "Pixel Pioneers",
      trackId: "game-dev",
      lead: { fullName: "Lead", primaryCollegeId: "CSE-001", collegeName: "College A", branch: "CSE", yearOfStudy: 3, whatsappNumber: "+919876543210", email: "lead@example.com" },
      members: [],
      consent: true,
    });

    expect(result).toEqual({ ok: true, status: 201, teamCode: "GGJ-1234ABCD" });
    expect(repository.createTeam).toHaveBeenCalledOnce();
  });

  it("maps duplicate identity conflicts to 409", async () => {
    const repository = { createTeam: vi.fn().mockRejectedValue({ code: "23505" }) };
    const result = await new RegistrationService(repository).registerTeam({
      teamName: "Pixel Pioneers",
      trackId: "game-dev",
      lead: { fullName: "Lead", primaryCollegeId: "CSE-001", collegeName: "College A", branch: "CSE", yearOfStudy: 3, whatsappNumber: "+919876543210", email: "lead@example.com" },
      members: [],
      consent: true,
    });

    expect(result).toEqual({ ok: false, status: 409, error: "A participant is already registered" });
  });
});
