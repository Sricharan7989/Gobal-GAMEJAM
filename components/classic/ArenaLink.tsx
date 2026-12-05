import Link from "next/link";
import type { ReactNode } from "react";

interface ArenaLinkProps {
  className: string;
  children: ReactNode;
  "aria-label"?: string;
}

/** The way back to the island. Nothing 3D is fetched until it is followed. */
export default function ArenaLink(props: ArenaLinkProps) {
  return <Link href="/" prefetch={false} {...props} />;
}
