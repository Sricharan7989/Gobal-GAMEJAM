import { Globe } from "lucide-react";
import { socialIcons } from "@/components/ui/socialIcons";
import { footer } from "@/lib/content";

export default function Socials() {
  return (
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
              className="flex size-11 items-center justify-center rounded-md border border-base text-lo transition-colors hover:border-accent hover:text-accent"
            >
              <Icon aria-hidden="true" className="size-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
