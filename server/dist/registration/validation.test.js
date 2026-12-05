import { describe, expect, it } from "vitest";
import { normalizeIdentity, normalizePhone, registrationSchema, } from "./validation.js";
describe("registration validation", () => {
    it("accepts a valid registration", () => {
        const result = registrationSchema.safeParse({
            fullName: "Asha Rao",
            primaryCollegeId: "CSE-001",
            collegeName: "Global Institute of Technology",
            course: "Computer Science",
            yearOfStudy: 3,
            whatsappNumber: "+919876543210",
            email: "asha@example.com",
            city: "Hyderabad",
            teamName: "Pixel Pioneers",
            consent: true,
        });
        expect(result.success).toBe(true);
    });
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
});
