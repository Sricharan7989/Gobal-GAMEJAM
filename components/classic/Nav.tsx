import { Gamepad2, Menu } from "lucide-react";
import RegisterButton from "@/components/ui/RegisterButton";
import { event, nav, navLinks, registerLink } from "@/lib/content";
import MenuDisclosure from "./MenuDisclosure";

function Links({ className }: { className: string }) {
  return (
    <ul className={className}>
      {navLinks.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            className="block rounded-sm px-3 py-2 text-sm font-medium text-lo transition-colors hover:text-hi"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-base bg-base">
      <nav
        aria-label={nav.label}
        className="mx-auto flex h-16 max-w-site items-center gap-2 px-4 sm:px-6"
      >
        <a
          href="#home"
          className="mr-auto flex min-w-0 items-center gap-2 rounded-sm font-display text-base font-bold sm:text-xl"
        >
          <Gamepad2 aria-hidden="true" className="size-6 shrink-0 text-accent" />
          <span className="truncate">{event.name}</span>
        </a>
        <Links className="hidden gap-1 lg:flex" />
        {/* The longer closed label shrinks on phones so the event name fits. */}
        <div className="shrink-0 leading-tight uppercase max-sm:*:data-[registration=closed]:w-28 max-sm:*:data-[registration=closed]:px-1 max-sm:*:data-[registration=closed]:text-[0.6875rem] lg:ml-4">
          <RegisterButton>{registerLink.label}</RegisterButton>
        </div>
        <MenuDisclosure className="lg:hidden">
          <summary
            aria-label={nav.menuLabel}
            className="flex size-11 cursor-pointer list-none items-center justify-center rounded-md border border-base transition-colors hover:border-accent [&::-webkit-details-marker]:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </summary>
          <div className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-base bg-raised">
            <Links className="mx-auto max-w-site px-3 py-2 sm:px-5" />
          </div>
        </MenuDisclosure>
      </nav>
    </header>
  );
}
