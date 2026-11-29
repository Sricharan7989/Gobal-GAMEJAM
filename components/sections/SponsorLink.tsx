import type { Sponsor } from "@/lib/types";

interface SponsorLinkProps {
  sponsor: Sponsor;
  className: string;
  /** Marquee copies are hidden from keyboard and screen reader users. */
  duplicate?: boolean;
}

// Shows the name until real logo files exist at sponsor.logo.
export default function SponsorLink({
  sponsor,
  className,
  duplicate = false,
}: SponsorLinkProps) {
  return (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      className={`group flex flex-col items-center justify-center rounded-lg border border-base bg-raised p-4 text-center font-display font-bold ${className}`}
    >
      <span className="text-accent opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0">
        {sponsor.name}
      </span>
    </a>
  );
}
