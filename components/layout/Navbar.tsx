"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Gamepad2, Menu } from "lucide-react";
import { event, nav, navLinks } from "@/lib/content";
import { useActiveSection } from "@/lib/animations/useActiveSection";
import { useNavbarScroll } from "@/lib/animations/useNavbarScroll";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

// Every section is tracked, including ones without a header link.
const sectionIds = navLinks.map((link) => link.id);
const MENU_ID = "mobile-menu";

interface NavbarProps {
  /** Server-rendered, because they depend on whether registration is open. */
  register: ReactNode;
  drawerRegister: ReactNode;
}

export default function Navbar({ register, drawerRegister }: NavbarProps) {
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const { show } = useNavbarScroll(header, pathname);
  const activeId = useActiveSection(sectionIds, pathname);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header
        ref={header}
        onFocus={show}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-20"
      >
        <div
          data-nav-bg
          aria-hidden="true"
          className="absolute inset-0 origin-top bg-base/80 opacity-0 backdrop-blur-lg"
        />
        <div
          data-nav-line
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 border-b border-base opacity-0"
        />
        <nav aria-label={nav.label} className="relative">
          <div
            data-nav-row
            className="pointer-events-auto mx-auto flex h-20 max-w-site items-center justify-between px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]"
          >
            <a
              data-nav-logo
              href="#home"
              className="flex origin-left items-center gap-2 justify-self-start rounded-sm font-display text-xl font-bold"
            >
              <Gamepad2 aria-hidden="true" className="size-7 text-accent" />
              {event.name}
            </a>

            <NavLinks activeId={activeId} />

            <div className="hidden justify-self-end lg:block">
              {register}
            </div>

            <button
              ref={trigger}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={nav.openMenu}
              aria-expanded={open}
              aria-controls={MENU_ID}
              className="flex size-12 cursor-pointer items-center justify-center rounded-md lg:hidden"
            >
              <Menu aria-hidden="true" className="size-6" />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu
        id={MENU_ID}
        open={open}
        onClose={close}
        activeId={activeId}
        triggerRef={trigger}
        register={drawerRegister}
      />
    </>
  );
}
