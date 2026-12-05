import type { RegistrationRepository } from "./registration.repository.js";
import { registrationSchema, type RegistrationInput } from "./validation.js";

export class RegistrationService {
  constructor(private readonly repository: RegistrationRepository) {}

  async registerTeam(payload: unknown) {
    const parsed = registrationSchema.safeParse(payload);
    if (!parsed.success) {
      return { ok: false as const, status: 400, error: "Invalid registration details" };
    }

    try {
      const result = await this.repository.createTeam(parsed.data as RegistrationInput);
      return { ok: true as const, status: 201, ...result };
    } catch (error) {
      const code = (error as { code?: string }).code;
      if (code === "23505") {
        return { ok: false as const, status: 409, error: "A participant is already registered" };
      }
      if (code === "REGISTRATION_CLOSED") {
        return { ok: false as const, status: 409, error: "Registration is closed" };
      }
      if (code === "REGISTRATION_FULL") {
        return { ok: false as const, status: 409, error: "Registration capacity reached" };
      }
      throw error;
    }
  }
}
