import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/registration/admin-auth";
import { getRegistrationDatabase } from "@/lib/registration/supabase";

export async function GET(request: Request, context: { params: Promise<{ teamId: string }> }) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { teamId } = await context.params;
  try {
    const database = getRegistrationDatabase();
    const { data, error } = await database
      .from("registration_teams")
      .select("id, team_id, team_name, status, created_at")
      .eq("team_id", teamId)
      .maybeSingle();

    if (error) throw error;
    if (!data) return NextResponse.json({ error: "Registration not found." }, { status: 404 });
    const { data: participants, error: participantError } = await database
      .from("registration_participants")
      .select("full_name, email, college_name, is_lead, whatsapp_number")
      .eq("team_id", data.id);
    if (participantError) throw participantError;
    return NextResponse.json({
      team: {
        teamId: data.team_id,
        teamName: data.team_name,
        status: data.status,
        createdAt: data.created_at,
        participants: participants ?? [],
      },
    }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Admin registration detail failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Registration record is temporarily unavailable." }, { status: 503 });
  }
}
