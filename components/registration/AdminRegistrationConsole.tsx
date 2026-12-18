"use client";

import { useState, type FormEvent } from "react";
import { LockKeyhole, LogOut, RefreshCw, Users } from "lucide-react";

interface TeamSummary {
  teamId: string;
  teamName: string;
  status: string;
  createdAt: string;
  participantCount: number;
}

interface Participant {
  full_name: string;
  email: string;
  college_name: string;
  is_lead: boolean;
  whatsapp_number: string | null;
}

interface TeamDetail extends TeamSummary {
  participants: Participant[];
}

interface TeamListResponse {
  teams: TeamSummary[];
  page: number;
  pageSize: number;
  total: number;
}

const pageSize = 25;

export default function AdminRegistrationConsole() {
  const [tokenInput, setTokenInput] = useState("");
  const [token, setToken] = useState("");
  const [teams, setTeams] = useState<TeamSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState<TeamDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadTeams(secret: string, requestedPage: number) {
    setLoading(true);
    setError("");
    setDetail(null);
    try {
      const response = await fetch(`/api/admin/registrations?page=${requestedPage}&pageSize=${pageSize}`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${secret}` },
      });
      const body = await response.json() as TeamListResponse & { error?: string };
      if (response.status === 401) {
        setToken("");
        throw new Error("That admin token was not accepted.");
      }
      if (!response.ok) throw new Error(body.error ?? "Could not load registrations.");
      setTeams(body.teams);
      setTotal(body.total);
      setPage(body.page);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load registrations.");
      if (requestedPage === 1) setTeams([]);
    } finally {
      setLoading(false);
    }
  }

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const secret = tokenInput.trim();
    if (!secret) return;
    setToken(secret);
    setTokenInput("");
    await loadTeams(secret, 1);
  }

  async function openTeam(teamId: string) {
    setDetail(null);
    setDetailLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/registrations/${encodeURIComponent(teamId)}`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await response.json() as { team?: TeamDetail; error?: string };
      if (response.status === 401) {
        setToken("");
        throw new Error("Admin access expired. Enter the token again.");
      }
      if (!response.ok || !body.team) throw new Error(body.error ?? "Could not load this team.");
      setDetail(body.team);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load this team.");
    } finally {
      setDetailLoading(false);
    }
  }

  function logout() {
    setToken("");
    setTokenInput("");
    setTeams([]);
    setTotal(0);
    setDetail(null);
    setPage(1);
    setError("");
  }

  if (!token) {
    return (
      <form onSubmit={login} className="mt-8 max-w-xl rounded-xl border border-base bg-raised p-5 sm:p-7">
        <label htmlFor="admin-token" className="block text-sm font-semibold">Admin access token</label>
        <input
          id="admin-token"
          type="password"
          autoComplete="off"
          value={tokenInput}
          onChange={(event) => setTokenInput(event.target.value)}
          required
          className="mt-2 min-h-12 w-full rounded-md border border-base bg-base px-3 text-hi outline-none focus:border-accent"
        />
        {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
        <button type="submit" disabled={loading} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-5 font-semibold text-on-accent disabled:opacity-60">
          <LockKeyhole aria-hidden="true" className="size-4" />
          {loading ? "Checking access…" : "Open registrations"}
        </button>
        <p className="mt-4 text-xs leading-5 text-lo">The token is kept in this page’s memory only and cleared when you log out or close the page.</p>
      </form>
    );
  }

  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <section className="mt-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-lo">{total} {total === 1 ? "team" : "teams"} · page {page} of {pageCount}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => void loadTeams(token, page)} disabled={loading} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-base px-3 text-sm text-lo hover:border-accent hover:text-hi disabled:opacity-50">
            <RefreshCw aria-hidden="true" className={`size-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button type="button" onClick={logout} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-base px-3 text-sm text-lo hover:border-accent hover:text-hi">
            <LogOut aria-hidden="true" className="size-4" /> Log out
          </button>
        </div>
      </div>

      {error && <p role="alert" className="mb-4 rounded-md border border-red-400/40 bg-red-950/30 p-3 text-sm text-red-200">{error}</p>}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="overflow-hidden rounded-xl border border-base bg-raised">
          <h2 className="border-b border-base px-4 py-3 font-semibold">Teams</h2>
          {teams.length ? (
            <ul className="divide-y divide-base">
              {teams.map((team) => (
                <li key={team.teamId}>
                  <button type="button" onClick={() => void openTeam(team.teamId)} className={`w-full p-4 text-left transition-colors hover:bg-base/70 ${detail?.teamId === team.teamId ? "bg-base/70" : ""}`}>
                    <span className="flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block break-words font-semibold">{team.teamName}</span>
                        <span className="mt-1 block font-mono text-xs text-lo">{team.teamId}</span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-lo"><Users aria-hidden="true" className="size-4" />{team.participantCount}</span>
                    </span>
                    <span className="mt-2 block text-xs text-lo">{new Date(team.createdAt).toLocaleString()} · {team.status}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-5 text-sm text-lo">{loading ? "Loading registrations…" : "No teams on this page."}</p>
          )}
          {pageCount > 1 && (
            <nav aria-label="Admin registration pages" className="flex items-center justify-between border-t border-base p-3">
              <button type="button" onClick={() => void loadTeams(token, page - 1)} disabled={page <= 1 || loading} className="min-h-10 rounded-md border border-base px-3 text-sm disabled:opacity-40">Previous</button>
              <button type="button" onClick={() => void loadTeams(token, page + 1)} disabled={page >= pageCount || loading} className="min-h-10 rounded-md border border-base px-3 text-sm disabled:opacity-40">Next</button>
            </nav>
          )}
        </div>

        <section aria-label="Selected team details" className="min-h-64 rounded-xl border border-base bg-raised p-5 sm:p-6">
          {detailLoading ? <p role="status" className="text-sm text-lo">Loading team details…</p> : detail ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-base pb-4">
                <div><p className="text-xs tracking-wide text-accent uppercase">Team {detail.status}</p><h2 className="mt-1 break-words font-display text-2xl font-bold">{detail.teamName}</h2></div>
                <code className="rounded border border-base px-2 py-1 text-xs text-lo">{detail.teamId}</code>
              </div>
              <p className="mt-3 text-xs text-lo">Submitted {new Date(detail.createdAt).toLocaleString()}</p>
              <ul className="mt-5 space-y-3">
                {detail.participants.map((person) => (
                  <li key={person.email} className="rounded-lg border border-base p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold">{person.full_name}</h3>
                      {person.is_lead && <span className="rounded-full border border-accent/50 px-2 py-0.5 text-xs text-accent">Team lead</span>}
                    </div>
                    <p className="mt-2 break-all text-sm"><a href={`mailto:${person.email}`} className="underline decoration-base underline-offset-4 hover:text-accent">{person.email}</a></p>
                    <p className="mt-1 text-sm text-lo">{person.college_name}</p>
                    {person.whatsapp_number && <p className="mt-1 text-sm text-lo">WhatsApp: <a href={`tel:${person.whatsapp_number}`} className="underline underline-offset-4 hover:text-accent">{person.whatsapp_number}</a></p>}
                  </li>
                ))}
              </ul>
            </>
          ) : <p className="text-sm text-lo">Select a team to view its private registration details.</p>}
        </section>
      </div>
    </section>
  );
}
