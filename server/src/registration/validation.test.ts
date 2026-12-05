import { describe, expect, it } from "vitest";
import {
  normalizeIdentity,
  normalizePhone,
  registrationSchema,
} from "./validation.js";

describe("registration validation", () => {

  it("rejects missing consent and invalid WhatsApp numbers", () => {
    const result = registrationSchema.safeParse({
      fullName: "Asha Rao",
      primaryCollegeId: "CSE-001",
      collegeName: "Global Institute of Technology",
      course: "Computer Science",
      yearOfStudy: 3,
      whatsappNumber: "not-a-phone",
      email: "asha@example.com",
      city: "Hyderabad",
      consent: false,
    });

    expect(result.success).toBe(false);
  });

  it("normalizes identity fields consistently", () => {
    expect(normalizeIdentity("  CSE-001 ")).toBe("cse-001");
    expect(normalizePhone("+91 (98765) 43210")).toBe("+919876543210");
  });

  it("accepts a team registration with one to four members", () => {
    const result = registrationSchema.safeParse({
      teamName: "Pixel Pioneers",
      trackId: "game-dev",
      lead: {
        fullName: "Asha Rao",
        primaryCollegeId: "CSE-001",
        collegeName: "Global Institute of Technology",
        branch: "Computer Science",
        yearOfStudy: 3,
        whatsappNumber: "+919876543210",
        email: "asha@example.com",
      },
      members: [],
      consent: true,
    });

    expect(result.success).toBe(true);
  });

  it("rejects teams with more than four participants or duplicate identities", () => {
    const member = {
      fullName: "Member",
      primaryCollegeId: "ECE-002",
      collegeName: "Another College",
      branch: "Electronics",
      yearOfStudy: 2,
      whatsappNumber: "+919876543211",
      email: "member@example.com",
    };
    const result = registrationSchema.safeParse({
      teamName: "Too Many",
      trackId: "ai-in-games",
      lead: {
        ...member,
        fullName: "Lead",
        primaryCollegeId: "CSE-001",
        whatsappNumber: "+919876543210",
        email: "lead@example.com",
      },
      members: [member, { ...member, primaryCollegeId: "ME-003", whatsappNumber: "+919876543212", email: "m3@example.com" }, { ...member, primaryCollegeId: "IT-004", whatsappNumber: "+919876543213", email: "m4@example.com" }, { ...member, primaryCollegeId: "CIV-005", whatsappNumber: "+919876543214", email: "m5@example.com" }],
      consent: true,
    });

    expect(result.success).toBe(false);
  });
});
