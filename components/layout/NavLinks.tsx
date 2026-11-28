import { useRef } from "react";
import { headerLinks } from "@/lib/content";
import { useNavIndicator } from "@/lib/animations/useNavIndicator";

export default function NavLinks({ activeId }: { activeId: string | null }) {
  const list = useRef<HTMLUListElement>(null);
  useNavIndicator(list, activeId);

  return (
    <ul ref={list} className="relative hidden items-center gap-1 lg:flex">
      {headerLinks.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            aria-current={activeId === link.id ? "location" : undefined}
            className="block rounded-sm px-3 py-2 text-sm font-medium text-lo hover:text-hi aria-[current]:text-hi"
          >
            {link.label}
          </a>
        </li>
      ))}
      <li
        data-indicator
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 w-px origin-left bg-accent opacity-0"
      />
    </ul>
  );
}
