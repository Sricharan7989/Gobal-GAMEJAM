import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { RegistrationDatabase } from "./database.types";

let client: ReturnType<typeof createClient<RegistrationDatabase>> | undefined;

export function getRegistrationDatabase() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) throw new Error("Registration storage is not configured");

  client ??= createClient<RegistrationDatabase>(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return client;
}
