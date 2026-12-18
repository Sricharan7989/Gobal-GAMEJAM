import { NextResponse } from "next/server";
import { getRegistrationDatabase } from "@/lib/registration/supabase";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const requestedPage = Number(url.searchParams.get("page") ?? "1");
  const page = Math.min(10_000, Math.max(1, Number.isSafeInteger(requestedPage) ? requestedPage : 1));
  const requestedPageSize = Number(url.searchParams.get("pageSize") ?? "25");
  const pageSize = Math.min(100, Math.max(1, Number.isSafeInteger(requestedPageSize) ? requestedPageSize : 25));
  const from = (page - 1) * pageSize;
  try {
    const database = getRegistrationDatabase();
    const { data, error } = await database.rpc("get_public_team_directory", {
      p_offset: from,
      p_limit: pageSize,
    });
    if (error) throw error;
    const total = data[0]?.total_count ?? 0;
    const teams = data.map(({ team_name, member_count }) => ({
      teamName: team_name,
      memberCount: member_count,
    }));
    return NextResponse.json({ teams, page, pageSize, total }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Public team directory unavailable", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Team directory is temporarily unavailable." }, { status: 503 });
  }
}
