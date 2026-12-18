"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw, Users } from "lucide-react";

interface DirectoryResponse {
  teams: { teamName: string; memberCount: number }[];
  page: number;
  pageSize: number;
  total: number;
}

const pageSize = 25;

export default function TeamsDirectory() {
  const [result, setResult] = useState<DirectoryResponse | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async (requestedPage: number) => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch(`/api/teams?page=${requestedPage}&pageSize=${pageSize}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Directory request failed");
      const data = await response.json() as DirectoryResponse;
      setResult(data);
      setPage(requestedPage);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`/api/teams?page=1&pageSize=${pageSize}`, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Directory request failed");
        return response.json() as Promise<DirectoryResponse>;
      })
      .then((data) => {
        if (active) setResult(data);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const pageCount = result ? Math.max(1, Math.ceil(result.total / result.pageSize)) : 1;

  return (
    <section aria-label="Registered teams directory" className="mt-9">
      <div className="mb-4 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-lo">
          {result ? `${result.total} ${result.total === 1 ? "team" : "teams"} registered` : "Loading registered teams…"}
        </p>
        <button
          type="button"
          onClick={() => void load(page)}
          disabled={loading}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-base px-3 text-sm font-medium text-lo transition-colors hover:border-accent hover:text-hi disabled:cursor-wait disabled:opacity-60"
        >
          <RefreshCw aria-hidden="true" className={`size-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {error ? (
        <div className="rounded-xl border border-base bg-raised p-6 sm:p-8">
          <p className="font-semibold">The team list couldn’t load.</p>
          <p className="mt-2 text-sm text-lo">Please check your connection and try again.</p>
          <button type="button" onClick={() => void load(page)} className="mt-5 min-h-11 rounded-md bg-accent px-4 text-sm font-semibold text-on-accent">
            Try again
          </button>
        </div>
      ) : loading && !result ? (
        <div className="rounded-xl border border-base bg-raised p-8 text-center text-sm text-lo">Loading teams…</div>
      ) : result?.teams.length ? (
        <>
          <ul className="grid gap-3 sm:grid-cols-2">
            {result.teams.map((team) => (
              <li key={team.teamName} className="flex min-h-24 items-center justify-between gap-4 rounded-xl border border-base bg-raised p-5">
                <span className="min-w-0 break-words font-display text-lg font-semibold">{team.teamName}</span>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-base px-3 py-1.5 text-sm text-lo">
                  <Users aria-hidden="true" className="size-4 text-accent" />
                  {team.memberCount} {team.memberCount === 1 ? "member" : "members"}
                </span>
              </li>
            ))}
          </ul>
          {pageCount > 1 && (
            <nav aria-label="Team directory pages" className="mt-6 flex items-center justify-center gap-3">
              <button type="button" onClick={() => void load(page - 1)} disabled={page <= 1 || loading} className="min-h-11 rounded-md border border-base px-4 text-sm disabled:opacity-40">
                Previous
              </button>
              <span className="text-sm text-lo">Page {page} of {pageCount}</span>
              <button type="button" onClick={() => void load(page + 1)} disabled={page >= pageCount || loading} className="min-h-11 rounded-md border border-base px-4 text-sm disabled:opacity-40">
                Next
              </button>
            </nav>
          )}
        </>
      ) : (
        <div className="rounded-xl border border-base bg-raised p-6 sm:p-8">
          <p className="font-semibold">No teams are listed yet.</p>
          <p className="mt-2 text-sm text-lo">Be among the first to register your team.</p>
          <Link href="/register" className="mt-5 inline-flex min-h-11 items-center rounded-md bg-accent px-4 text-sm font-semibold text-base">
            Start team registration
          </Link>
        </div>
      )}
    </section>
  );
}
