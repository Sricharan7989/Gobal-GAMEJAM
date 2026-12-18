import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/registration/admin-auth";
import { getRegistrationDatabase } from "@/lib/registration/supabase";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const url = new URL(request.url);
  const requestedPage = Number(url.searchParams.get("page") ?? "1");
  const page = Math.min(10_000, Math.max(1, Number.isSafeInteger(requestedPage) ? requestedPage : 1));
  const requestedPageSize = Number(url.searchParams.get("pageSize") ?? "25");
  const pageSize = Math.min(100, Math.max(1, Number.isSafeInteger(requestedPageSize) ? requestedPageSize : 25));
  const from = (page - 1) * pageSize;

  try {
    const database = getRegistrationDatabase();
    const { data, error, count } = await database
      .from("registration_teams")
      .select("id, team_id, team_name, status, created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, from + pageSize - 1);

    if (error) throw error;
    const teams = data ?? [];
    const { data: participants, error: participantError } = teams.length
      ? await database.from("registration_participants")
          .select("team_id")
          .in("team_id", teams.map((team) => team.id))
      : { data: [], error: null };
    if (participantError) throw participantError;
    const records = teams.map((team) => ({
      teamId: team.team_id,
      teamName: team.team_name,
      status: team.status,
      createdAt: team.created_at,
      participantCount: (participants ?? []).filter((participant) => participant.team_id === team.id).length,
    }));
    return NextResponse.json({ teams: records, page, pageSize, total: count ?? 0 }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Admin registration listing failed", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Registration records are temporarily unavailable." }, { status: 503 });
  }
}
