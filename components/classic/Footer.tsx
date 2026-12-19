import { Gamepad2 } from "lucide-react";
import Link from "next/link";
import AssetCredits from "@/components/ui/AssetCredits";
import { event, footer } from "@/lib/content";
import FooterLink, { footerLinkClass } from "./FooterLink";
import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="border-t border-base">
      <div className="mx-auto max-w-site px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[2fr_3fr]">
          <div>
            <p className="flex items-center gap-2 font-display text-xl font-bold">
              <Gamepad2 aria-hidden="true" className="size-6 text-accent" />
              {event.name}
            </p>
            <p className="mt-3 text-sm text-lo">{footer.note}</p>
            <p className="mt-1 text-sm text-lo">{event.college}</p>
            <a href={`mailto:${event.contactEmail}`} className={footerLinkClass}>
              {event.contactEmail}
            </a>
            <p><Link href="/teams" className={footerLinkClass}>Browse registered teams</Link></p>
          </div>
          <nav
            aria-label={footer.navLabel}
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            {footer.columns.map((column) => (
              <div key={column.title}>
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
          <div className="space-y-1 text-center text-sm text-lo sm:text-left">
            <p>{footer.copyright}</p>
            <AssetCredits />
          </div>
          {footer.socials.length > 0 && <Socials />}
        </div>
      </div>
    </footer>
  );
}
