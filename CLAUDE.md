# Project: Gaming Hackathon Site — 3D Arena

## What this is
A gamified event site for a college gaming hackathon. Visitors control a
low-poly warrior in a single 3D island scene and walk to stations to read
about the event. Registration itself is a normal 2D page.

## Division of work
I am the FRONTEND developer. I own:
  app/page.tsx, app/layout.tsx, app/classic/**,
  components/**, lib/** (except schema.ts and db.ts)
My teammate owns the BACKEND:
  app/register/**, app/actions/**, app/admin/**, app/api/**,
  lib/db.ts, lib/email.ts, lib/schema.ts
NEVER create or edit files in his folders. If something needs a backend,
stub it with mock data and tell me.
lib/types.ts is a SHARED CONTRACT. Do not edit it without telling me why.

## Stack
Next.js App Router, TypeScript strict, Tailwind CSS.
3D:     three, @react-three/fiber, @react-three/drei, @react-three/postprocessing
State:  zustand
2D animation: gsap + @gsap/react
Icons:  lucide-react
NO physics engine. NO framer-motion. NO shadcn.

## World rules
- No physics engine. No gravity, no rigid bodies, no character controller.
- Elevation comes from ONE downward raycast per frame against meshes
  marked userData.walkable. The player's Y is lerped to the hit point.
- MAX_STEP_HEIGHT blocks moves onto surfaces too tall to step up,
  which is what makes walls behave like walls.
- A raycast that hits nothing means no ground, so the move is rejected.
  That is the island boundary. There is no radius clamp.
- All readable content lives in 2D HTML overlay panels, never as 3D text.
- 3D is navigation only. lib/content.ts is the single source of content.
- Repeated props (trees, rocks, lanterns) use drei <Instances>.
- Target: under 150 draw calls, under 5MB of assets, 60fps on a laptop.
- /classic is a conventional 2D version of the same content and must
  always work independently of the 3D scene.
- Registration must NEVER depend on the 3D world loading.

## Assets on disk
public/models/warrior.glb   player character
public/models/wizard.glb    NPC, stands beside the throne
Both are Quaternius RPG Character Pack, CC0, glTF 2.0, textures embedded.
Warrior body height is 2.89 units at scale 1, feet at Y=0.
Warrior animation clips, exact names:
  Death, Idle, Idle_Attacking, Idle_Weapon, PickUp, Punch, RecieveHit,
  Roll, Run, Run_Weapon, Sword_Attack, Sword_Attack2, Walk

## Design tokens (use these, do not invent colors)
bg-base      #07070F   near black, cool
bg-raised    #121225   panels and cards
border-base  #262640
text-hi      #F2F2F5
text-lo      #8A8AA0
accent       #FFB547   warm lantern gold — throne, prizes, primary CTA
accent-alt   #7C5CFF   violet — night sky, secondary glow
Display font: Space Grotesk.  Body font: Inter.
Radius: sm 6px, md 12px, lg 20px.
Mood: night time, lantern lit, cool blue shadows with warm gold light.

## Code rules
- TypeScript strict. No `any`. No non-null `!` assertions.
- "use client" only where actually needed.
- Keep components under 150 lines. Split if bigger.
- Tunable numbers (speeds, scales, positions) live in lib/world-config.ts
  as named exports. Never inline a magic number I will want to tweak.
- No comments that restate the code.
- Tailwind classes only, except for values GSAP or R3F must set.

## How to work with me
- State your plan in under 10 lines before writing code.
- Do not install packages without asking.
- After each phase, list exactly what you created or changed.
- Do not add Claude attribution to commit messages.