import Link from "next/link";
import { Gamepad2, Globe } from "lucide-react";
import ComingSoonTrigger from "@/components/ui/coming-soon/ComingSoonTrigger";
import RegistrationGate from "@/components/ui/RegistrationGate";
import { socialIcons } from "@/components/ui/socialIcons";
import {
  event,
  footer,
  registerLink,
  registrationClosedLabel,
} from "@/lib/content";

const textClass = "inline-block py-1 text-sm text-lo";
const linkClass = `${textClass} rounded-sm hover:text-hi`;

function FooterLink({ label, href }: { label: string; href: string }) {
  if (!href.startsWith("/")) {
    return (
      <a href={href} className={linkClass}>
        {label}
      </a>
    );
  }

  const link = (
    <Link href={href} className={linkClass}>
      {label}
    </Link>
  );
  if (href !== registerLink.href) return link;

  return (
    <RegistrationGate
      open={link}
      comingSoon={
        <ComingSoonTrigger className={linkClass}>{label}</ComingSoonTrigger>
      }
      closed={<span className={textClass}>{registrationClosedLabel}</span>}
    />
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-base">
      <div className="mx-auto max-w-site px-6 py-16">
        <div className="grid gap-10 md:grid-cols-[2fr_3fr]">
          <div>
            <p className="flex items-center gap-2 font-display text-xl font-bold">
              <Gamepad2 aria-hidden="true" className="size-6 text-accent" />
              {event.name}
            </p>
            <p className="mt-3 text-sm text-lo">{footer.note}</p>
            <p className="mt-1 text-sm text-lo">{event.college}</p>
          </div>

          <nav
            aria-label={footer.navLabel}
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            {footer.columns.map((column) => (
              <div key={column.title} data-footer-column>
                <h3 className="text-sm font-bold">{column.title}</h3>
                <ul className="mt-3 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center gap-6 border-t border-base pt-8 sm:flex-row sm:justify-between">
          <p className="text-center text-sm text-lo">{footer.copyright}</p>
          <ul aria-label={footer.socialLabel} className="flex gap-2">
            {footer.socials.map((social) => {
              const Icon = socialIcons[social.id] ?? Globe;
              return (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-11 items-center justify-center rounded-md border border-base text-lo hover:text-accent"
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
