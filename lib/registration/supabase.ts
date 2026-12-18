import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { RegistrationDatabase } from "./database.types";

let client: ReturnType<typeof createClient<RegistrationDatabase>> | undefined;

export function getRegistrationDatabase() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) throw new Error("Registration storage is not configured");

  let projectUrl: URL;
  try {
    projectUrl = new URL(url);
  } catch {
    throw new Error("SUPABASE_URL must be a valid project root URL");
  }
  if (
    !["http:", "https:"].includes(projectUrl.protocol) ||
    projectUrl.pathname !== "/" ||
    projectUrl.search ||
    projectUrl.hash
  ) {
    throw new Error("SUPABASE_URL must be the project root, without an API path");
  }

  client ??= createClient<RegistrationDatabase>(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return client;
}
