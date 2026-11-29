import { Suspense, type ReactNode } from "react";
import { loadStats } from "@/lib/stats";

interface GateProps {
  open: ReactNode;
  closed: ReactNode;
}

async function Resolved({ open, closed }: GateProps) {
  const { registrationOpen } = await loadStats();
  // Unknown counts as open: the register route has the final say.
  return registrationOpen === false ? closed : open;
}

export default function RegistrationGate({ open, closed }: GateProps) {
  return (
    <Suspense fallback={open}>
      <Resolved open={open} closed={closed} />
    </Suspense>
  );
}
