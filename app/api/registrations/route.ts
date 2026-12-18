import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { registrationSchema } from "@/lib/registration/schema";
import { getRegistrationDatabase } from "@/lib/registration/supabase";

function invalidBody() {
  return NextResponse.json({ error: "Invalid registration details." }, { status: 400 });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > 16_384) {
    return NextResponse.json({ error: "Registration details are too large." }, { status: 413 });
  }

  let input;
  try {
    input = registrationSchema.parse(await request.json());
  } catch (error) {
    if (error instanceof ZodError || error instanceof SyntaxError) return invalidBody();
    return NextResponse.json({ error: "Unable to read registration details." }, { status: 400 });
  }

  try {
    const teamId = `GGJ27-${randomBytes(12).toString("hex").toUpperCase()}`;
    const database = getRegistrationDatabase();
    const { error } = await database.rpc("create_team_registration", {
      p_team_id: teamId,
      p_team_name: input.teamName,
      p_lead: input.lead,
      p_members: input.members,
      p_consent: input.consent,
    });

    if (error?.code === "23505") {
      return NextResponse.json(
        { error: "A team name or participant email is already registered." },
        { status: 409 },
      );
    }
    if (error) throw error;
    return NextResponse.json({ teamId }, { status: 201 });
  } catch (error) {
    console.error("Team registration failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Registration could not be saved. Please try again." }, { status: 503 });
  }
}
