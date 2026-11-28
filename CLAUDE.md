# Project: Gaming Hackathon Event Site

## What this is
A single-scroll landing page for a college gaming hackathon, plus a
registration flow. Built in one Next.js repo by two people.

## Division of work
- I am the FRONTEND developer. I own:
  app/page.tsx, app/layout.tsx, components/**, lib/animations/**,
  lib/mock-data.ts, lib/content.ts, globals.css
- My teammate owns the BACKEND. He owns:
  app/register/**, app/actions/**, app/admin/**, app/api/**,
  lib/db.ts, lib/email.ts, lib/schema.ts
- NEVER create or edit files in his folders. If something needs a
  backend, stub it with mock data and tell me.
- lib/types.ts is a SHARED CONTRACT. Do not edit it without
  telling me explicitly why.

## Stack
Next.js App Router, TypeScript (strict), Tailwind CSS,
GSAP 3 + @gsap/react, Lenis for smooth scroll, lucide-react icons.
No other UI or animation library. No shadcn. No framer-motion.

## Design tokens (use these, do not invent colors)
bg-base      #07070A
bg-raised    #111118
border-base  #22222E
text-hi      #F2F2F5
text-lo      #8A8A9A
accent       #00E5A0
Display font: Space Grotesk.  Body font: Inter.
Radius: sm 6px, md 12px, lg 20px.
Section padding: py-24 mobile, py-40 desktop.
Container: max-w-[1280px], px-6.

## Landing page sections, in order
hero, about, tracks, timeline, prizes, sponsors, faq, cta-footer
Nav links are anchor jumps to #ids on the same page, not routes.

## Animation rules
- Only animate transform and opacity (x, y, scale, rotate, clipPath, opacity).
  Never animate width, height, top, left, margin.
- Every GSAP call in React goes inside useGSAP() with a scope ref.
- Wrap heavy scroll effects in gsap.matchMedia("(min-width: 768px)").
- Respect prefers-reduced-motion: show final state, skip motion.
- Animation logic lives in lib/animations/ as hooks, not inline in JSX.

## Code rules
- TypeScript strict. No `any`. No non-null `!` assertions.
- Server Components by default. "use client" only where needed.
- No comments that restate the code. Comment only non-obvious reasons.
- Keep each component under 150 lines. Split if bigger.
- Tailwind classes only. No styled-components, no CSS modules,
  no inline style objects except for GSAP-set values.

## How to work with me
- Before writing code, state your plan in under 10 lines and wait if
  the task is ambiguous.
- Do not install packages without asking.
- After each phase, list exactly what you created or changed.
- Do not add Claude attribution to commit messages.