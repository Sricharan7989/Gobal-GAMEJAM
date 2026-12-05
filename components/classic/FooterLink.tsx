import ComingSoonTrigger from "@/components/ui/coming-soon/ComingSoonTrigger";
import RegistrationGate from "@/components/ui/RegistrationGate";
import { registerLink, registrationClosedLabel } from "@/lib/content";

const textClass = "inline-block py-1 text-sm break-words text-lo";
export const footerLinkClass = `${textClass} rounded-sm transition-colors hover:text-hi`;

interface FooterLinkProps {
  label: string;
  href: string;
}

export default function FooterLink({ label, href }: FooterLinkProps) {
  const link = (
    <a href={href} className={footerLinkClass}>
      {label}
    </a>
  );
  if (href !== registerLink.href) return link;

  return (
    <RegistrationGate
      open={link}
      comingSoon={
        <ComingSoonTrigger className={footerLinkClass}>
          {label}
        </ComingSoonTrigger>
      }
      closed={<span className={textClass}>{registrationClosedLabel}</span>}
    />
  );
}
