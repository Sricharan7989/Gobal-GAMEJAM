import Image from "next/image";
import { Globe } from "lucide-react";
import Card from "@/components/ui/Card";
import { socialIcons } from "@/components/ui/socialIcons";
import { teamSection } from "@/lib/content";
import type { TeamMember } from "@/lib/types";

const PHOTO = 80;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function TeamCard({ member }: { member: TeamMember }) {
  const { name, role, photo, socials = [] } = member;

  return (
    <Card className="flex flex-1 flex-col items-center text-center">
      {photo ? (
        <Image
          src={photo}
          alt={teamSection.photoAlt.replace("{name}", name)}
          width={PHOTO}
          height={PHOTO}
          className="size-20 rounded-lg border border-base object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-20 items-center justify-center rounded-lg border border-base bg-base font-display text-2xl font-bold text-accent"
        >
          {initials(name)}
        </span>
      )}
      <h3 className="mt-4 break-words font-display text-lg font-semibold">{name}</h3>
      <p className="mt-1 text-sm text-lo">{role}</p>
      <ul className="mt-3 flex gap-2">
        {socials.map((social) => {
          const Icon = socialIcons[social.id] ?? Globe;
          return (
            <li key={social.id}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}, ${social.label}`}
                className="flex size-11 items-center justify-center rounded-md border border-base text-lo transition-colors hover:border-accent hover:text-accent"
              >
                <Icon aria-hidden="true" className="size-5" />
              </a>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
