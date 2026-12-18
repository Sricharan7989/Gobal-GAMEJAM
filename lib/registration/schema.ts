import { z } from "zod";

const emailSchema = z.string().trim().email().max(254).transform((value) => value.toLowerCase());

const participantSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: emailSchema,
  collegeName: z.string().trim().min(2).max(160),
});

export const registrationSchema = z.object({
  teamName: z.string().trim().min(2).max(120),
  consent: z.literal(true),
  lead: participantSchema.extend({
    whatsappNumber: z.string().trim().transform((value) => value.replace(/[\s()-]/g, ""))
      .pipe(z.string().regex(/^\+?[1-9]\d{7,14}$/)),
  }),
  members: z.array(participantSchema).max(3),
}).superRefine((registration, context) => {
  const allParticipants = [registration.lead, ...registration.members];
  const emails = allParticipants.map(({ email }) => email);
  if (new Set(emails).size !== emails.length) {
    context.addIssue({
      code: "custom",
      path: ["members"],
      message: "Each participant must use a different email address.",
    });
  }
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
