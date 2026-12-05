import { Suspense, type ReactNode } from "react";
import { registrationStatusOf } from "@/lib/live-stats";
import { loadStats } from "@/lib/stats";

interface GateProps {
  open: ReactNode;
  comingSoon: ReactNode;
  closed: ReactNode;
}

async function Resolved({ open, comingSoon, closed }: GateProps) {
  const status = registrationStatusOf(await loadStats());
  return { open, coming_soon: comingSoon, closed }[status];
}

export default function RegistrationGate(props: GateProps) {
  // Until the status is known, offer nothing that navigates.
  return (
    <Suspense fallback={props.comingSoon}>
      <Resolved {...props} />
    </Suspense>
  );
}
