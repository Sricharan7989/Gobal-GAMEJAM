"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clipboard, ExternalLink, Plus, Trash2 } from "lucide-react";
import { officialRegistrationUrl } from "@/lib/content";

interface ParticipantFields {
  fullName: string;
  email: string;
  collegeName: string;
}

interface LeadFields extends ParticipantFields {
  whatsappNumber: string;
}

const emptyParticipant = (): ParticipantFields => ({ fullName: "", email: "", collegeName: "" });
const emptyLead = (): LeadFields => ({ ...emptyParticipant(), whatsappNumber: "" });
const inputClass = "mt-1.5 h-12 w-full rounded-md border border-base bg-base px-3 text-base text-hi placeholder:text-lo focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";
const labelClass = "block min-w-0 text-sm font-medium text-hi";

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  required = true,
  autoComplete,
  pattern,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  autoComplete?: string;
  pattern?: string;
}) {
  return (
    <label htmlFor={id} className={labelClass}>
      {label}
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
        required={required}
        autoComplete={autoComplete}
        pattern={pattern}
      />
    </label>
  );
}

export default function RegistrationFlow() {
  const [step, setStep] = useState<"instructions" | "form" | "success">("instructions");
  const [understood, setUnderstood] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [lead, setLead] = useState<LeadFields>(emptyLead);
  const [members, setMembers] = useState<ParticipantFields[]>([]);
  const [consent, setConsent] = useState(false);
  const [teamId, setTeamId] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function updateMember(index: number, key: keyof ParticipantFields, value: string) {
    setMembers((current) => current.map((member, memberIndex) =>
      memberIndex === index ? { ...member, [key]: value } : member,
    ));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamName, lead, members, consent }),
      });
      const result: { teamId?: string; error?: string } = await response.json();
      if (!response.ok || !result.teamId) {
        setError(result.error ?? "We couldn't save your team. Please try again.");
        return;
      }
      setTeamId(result.teamId);
      setStep("success");
    } catch {
      setError("We couldn't reach the registration service. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copyTeamId() {
    try {
      await navigator.clipboard.writeText(teamId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  if (step === "instructions") {
    return (
      <section className="mt-8 rounded-xl border border-base bg-raised p-5 sm:mt-10 sm:p-8" aria-labelledby="instructions-title">
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Before you begin · 2 required steps</p>
        <h2 id="instructions-title" className="mt-3 text-2xl font-bold sm:text-3xl">Complete both registrations</h2>
        <ol className="mt-6 space-y-5">
          <li className="flex gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent font-display font-bold text-accent">1</span>
            <div><h3 className="font-semibold">Submit your team details here</h3><p className="mt-1 text-sm text-lo">The team lead fills this form with the team name and details for each participant. Teams may have one to four people from any colleges.</p></div>
          </li>
          <li className="flex gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent font-display font-bold text-accent">2</span>
            <div><h3 className="font-semibold">Finish registration on Global Game Jam</h3><p className="mt-1 text-sm text-lo">After this form is saved, use the button on the confirmation screen to continue to the official Sri City IIIT jam page. Your registration is complete only after both steps.</p></div>
          </li>
        </ol>
        <label className="mt-7 flex cursor-pointer items-start gap-3 rounded-md border border-base p-4 text-sm text-lo">
          <input type="checkbox" checked={understood} onChange={(event) => setUnderstood(event.target.checked)} className="mt-0.5 size-4 shrink-0 accent-accent" />
          <span>I understand that I must submit this team form and then complete the official Global Game Jam registration.</span>
        </label>
        <button type="button" disabled={!understood} onClick={() => setStep("form")} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-accent bg-accent px-5 font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto">
          Continue to team form <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </section>
    );
  }

  if (step === "success") {
    return (
      <section className="mt-8 rounded-xl border border-accent/50 bg-raised p-5 text-center sm:mt-10 sm:p-9" aria-labelledby="success-title" aria-live="polite">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-accent text-accent"><Check aria-hidden="true" className="size-7" /></span>
        <p className="mt-5 font-mono text-xs tracking-[0.18em] text-accent uppercase">Team details saved</p>
        <h2 id="success-title" className="mt-2 text-2xl font-bold sm:text-3xl">One more step to complete registration</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-lo">Save your team ID for your records. Your team details are stored, but you must also finish registration on the official Global Game Jam page.</p>
        <div className="mx-auto mt-6 flex max-w-md items-center justify-between gap-3 rounded-lg border border-base bg-base p-3 sm:p-4">
          <code className="min-w-0 break-all text-left font-mono text-base font-semibold tracking-wide text-hi sm:text-lg">{teamId}</code>
          <button type="button" onClick={copyTeamId} className="inline-flex h-10 shrink-0 items-center gap-2 rounded-md border border-base px-3 text-sm text-lo hover:border-accent hover:text-hi" aria-label="Copy team ID">
            {copied ? <Check aria-hidden="true" className="size-4 text-accent" /> : <Clipboard aria-hidden="true" className="size-4" />}
            <span className="hidden sm:inline">{copied ? "Copied" : "Copy ID"}</span>
          </button>
        </div>
        <a href={officialRegistrationUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90 sm:w-auto sm:text-base">
          Continue to official GGJ registration <ExternalLink aria-hidden="true" className="size-4" />
        </a>
        <p className="mt-4 text-xs text-lo">This opens the official site in a new tab. Return here if you need to copy your team ID.</p>
        <p className="mt-5 text-sm text-lo">Curious who else is joining? <Link href="/teams" className="font-medium text-accent underline underline-offset-4">Browse registered teams</Link>.</p>
      </section>
    );
  }

  return (
    <section className="mt-8 rounded-xl border border-base bg-raised p-5 sm:mt-10 sm:p-8" aria-labelledby="form-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Step 1 of 2 · team details</p><h2 id="form-title" className="mt-2 text-2xl font-bold sm:text-3xl">Your team</h2></div>
        <button type="button" onClick={() => setStep("instructions")} className="rounded-sm py-1 text-sm text-lo underline underline-offset-4 hover:text-hi">Review instructions</button>
      </div>
      <p className="mt-3 text-sm text-lo">Enter each participant once. Solo registration is allowed, and teammates may be from different colleges.</p>

      <form onSubmit={submit} className="mt-7 space-y-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2"><Field id="team-name" label="Team name" value={teamName} onChange={setTeamName} autoComplete="organization-title" /></div>
          <div className="sm:col-span-2"><h3 className="text-lg font-semibold">Team lead</h3><p className="mt-1 text-sm text-lo">The lead submits the form and is the team contact.</p></div>
          <Field id="lead-name" label="Full name" value={lead.fullName} onChange={(value) => setLead((current) => ({ ...current, fullName: value }))} autoComplete="name" />
          <Field id="lead-email" label="Work or student email" type="email" value={lead.email} onChange={(value) => setLead((current) => ({ ...current, email: value }))} autoComplete="email" />
          <Field id="lead-college" label="College name" value={lead.collegeName} onChange={(value) => setLead((current) => ({ ...current, collegeName: value }))} autoComplete="organization" />
          <Field id="lead-whatsapp" label="WhatsApp number" type="tel" value={lead.whatsappNumber} onChange={(value) => setLead((current) => ({ ...current, whatsappNumber: value }))} autoComplete="tel" pattern="\+?[1-9][0-9\s()\-]{7,20}" />
        </div>

        <div className="border-t border-base pt-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><h3 className="text-lg font-semibold">Teammates</h3><p className="mt-1 text-sm text-lo">Optional · add up to three people.</p></div>
            {members.length < 3 && <button type="button" onClick={() => setMembers((current) => [...current, emptyParticipant()])} className="inline-flex h-10 items-center gap-2 rounded-md border border-base px-3 text-sm font-medium text-hi hover:border-accent"><Plus aria-hidden="true" className="size-4" />Add teammate</button>}
          </div>
          {members.length > 0 && <ol className="mt-5 space-y-5">{members.map((member, index) => <li key={index} className="rounded-lg border border-base p-4 sm:p-5"><div className="mb-4 flex items-center justify-between gap-3"><h4 className="font-semibold">Teammate {index + 1}</h4><button type="button" onClick={() => setMembers((current) => current.filter((_, memberIndex) => memberIndex !== index))} className="inline-flex size-10 items-center justify-center rounded-md text-lo hover:bg-base hover:text-hi" aria-label={`Remove teammate ${index + 1}`}><Trash2 aria-hidden="true" className="size-4" /></button></div><div className="grid gap-4 sm:grid-cols-2"><Field id={`member-${index}-name`} label="Full name" value={member.fullName} onChange={(value) => updateMember(index, "fullName", value)} autoComplete="name" /><Field id={`member-${index}-email`} label="Work or student email" type="email" value={member.email} onChange={(value) => updateMember(index, "email", value)} autoComplete="email" /><div className="sm:col-span-2"><Field id={`member-${index}-college`} label="College name" value={member.collegeName} onChange={(value) => updateMember(index, "collegeName", value)} autoComplete="organization" /></div></div></li>)}</ol>}
        </div>

        {error && <p role="alert" className="rounded-md border border-red-400/40 bg-red-950/30 p-3 text-sm text-red-200">{error}</p>}
        <div className="border-t border-base pt-6">
          <p className="text-sm text-lo">Event administrators can access these details to manage registration. The public team list shows only team names and member counts.</p>
          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-md border border-base p-4 text-sm text-lo">
            <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-0.5 size-4 shrink-0 accent-accent" required />
            <span>I confirm that every teammate knows their name, email, and college details are being submitted for this event.</span>
          </label>
          <button type="submit" disabled={submitting} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60 sm:w-auto">
            {submitting ? "Saving team…" : "Save team details"} <ArrowRight aria-hidden="true" className="size-4" />
          </button>
          <p className="mt-3 text-xs text-lo">After saving, you’ll receive a team ID and a link to complete the official registration.</p>
        </div>
      </form>
    </section>
  );
}
