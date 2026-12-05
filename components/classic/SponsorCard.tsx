import { existsSync } from "node:fs";
import { basename, join } from "node:path";
import Image from "next/image";
import type { Sponsor } from "@/lib/types";

interface SponsorCardProps {
  sponsor: Sponsor;
  className: string;
  logo: { width: number; height: number };
}

// The name stands in until the logo file is added, so nothing renders broken.
const hasLogo = (path: string) =>
  existsSync(join(process.cwd(), "public", "sponsors", basename(path)));

export default function SponsorCard(props: SponsorCardProps) {
  const { sponsor, className, logo } = props;

  return (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center rounded-lg border border-base bg-raised p-3 text-center font-display font-bold text-accent transition-colors hover:border-accent ${className}`}
    >
      {hasLogo(sponsor.logo) ? (
        <Image
          src={sponsor.logo}
          alt={sponsor.name}
          {...logo}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        sponsor.name
      )}
    </a>
  );
}
