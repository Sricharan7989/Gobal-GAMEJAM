import { z } from "zod";

export const registrationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  primaryCollegeId: z.string().trim().min(2).max(80),
  collegeName: z.string().trim().min(2).max(160),
  course: z.string().trim().min(2).max(120),
  yearOfStudy: z.coerce.number().int().min(1).max(8),
  whatsappNumber: z.string().trim().regex(/^\+?[1-9]\d{9,14}$/),
  email: z.string().trim().email().max(254),
  city: z.string().trim().min(2).max(120),
  teamName: z.string().trim().min(2).max(120).optional(),
  consent: z.literal(true),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;

export function normalizeIdentity(value: string): string {
  return value.trim().toLocaleLowerCase("en-US");
}

export function normalizePhone(value: string): string {
  return value.replace(/[\s()-]/g, "").trim();
}
