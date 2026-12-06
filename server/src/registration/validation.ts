import { z } from "zod";

const participantSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  primaryCollegeId: z.string().trim().min(2).max(80),
  collegeName: z.string().trim().min(2).max(160),
  branch: z.string().trim().min(2).max(120),
  yearOfStudy: z.coerce.number().int().min(1).max(8),
  whatsappNumber: z.string().trim().regex(/^\+?[1-9]\d{9,14}$/),
  email: z.string().trim().email().max(254),
});

const participantListSchema = z.array(participantSchema).max(3);

export const registrationSchema = z.object({
  teamName: z.string().trim().min(2).max(120),
  trackId: z.enum(["game-dev", "ai-in-games", "web3-gaming", "open-innovation"]),
  lead: participantSchema,
  members: participantListSchema,
  consent: z.literal(true),
}).superRefine((registration, context) => {
  const participants = [registration.lead, ...registration.members];
  const collegeIds = new Set(participants.map((participant) => normalizeIdentity(participant.primaryCollegeId)));
  const phoneNumbers = new Set(participants.map((participant) => normalizePhone(participant.whatsappNumber)));
  const emails = new Set(participants.map((participant) => normalizeIdentity(participant.email)));

  if (collegeIds.size !== participants.length) {
    context.addIssue({ code: "custom", path: ["members"], message: "Participant college IDs must be unique" });
  }
  if (phoneNumbers.size !== participants.length) {
    context.addIssue({ code: "custom", path: ["members"], message: "Participant WhatsApp numbers must be unique" });
  }
  if (emails.size !== participants.length) {
    context.addIssue({ code: "custom", path: ["members"], message: "Participant emails must be unique" });
  }
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
export type ParticipantInput = z.infer<typeof participantSchema>;

export function normalizeIdentity(value: string): string {
  return value.trim().toLocaleLowerCase("en-US");
}

export function normalizePhone(value: string): string {
  return value.replace(/[\s()-]/g, "").trim();
}
