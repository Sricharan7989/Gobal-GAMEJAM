"use client";

import { useRef, type MouseEvent, type RefObject } from "react";
import { Globe, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { socialIcons } from "@/components/ui/socialIcons";
import { footer, headerLinks, nav, registerLink } from "@/lib/content";
import { scrollToSection } from "@/lib/animations/lenis";
import { useDrawerAnimation } from "@/lib/animations/useDrawerAnimation";
import { useDrawerBehaviour } from "./useDrawerBehaviour";

interface MobileMenuProps {
  id: string;
  open: boolean;
  onClose: () => void;
  activeId: string | null;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export default function MobileMenu(props: MobileMenuProps) {
  const { id, open, onClose, activeId, triggerRef } = props;
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useDrawerAnimation(root, open);
  useDrawerBehaviour(open, onClose, panel, triggerRef);

  const goTo = (event: MouseEvent, hash: string) => {
    event.preventDefault();
    onClose();
    // Wait a frame so the scroll lock is released and Lenis is running again.
    requestAnimationFrame(() => scrollToSection(hash, { moveFocus: false }));
  };

  return (
    <div
      ref={root}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label={nav.menuLabel}
      inert={!open}
      className="invisible fixed inset-0 z-60 overflow-hidden lg:hidden"
    >
      <div
        data-drawer-backdrop
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-base/80 backdrop-blur-sm"
      />
      <div
        ref={panel}
        data-drawer-panel
        data-lenis-prevent
        className="absolute inset-y-0 right-0 flex w-4/5 max-w-sm flex-col overflow-y-auto border-l border-base bg-raised px-6 pb-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={nav.closeMenu}
          className="my-4 flex size-12 shrink-0 cursor-pointer items-center justify-center self-end rounded-md"
        >
          <X aria-hidden="true" className="size-6" />
        </button>

        <nav aria-label={nav.menuLabel}>
          <ul>
            {headerLinks.map((link) => (
              <li key={link.id} data-drawer-item>
                <a
                  href={link.href}
                  onClick={(event) => goTo(event, link.href)}
                  aria-current={activeId === link.id ? "location" : undefined}
                  className="block rounded-sm border-b border-base py-4 font-display text-2xl font-bold aria-[current]:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto pt-8">
          <div data-drawer-item onClick={onClose} className="grid">
            <Button href={registerLink.href} size="lg">
              {registerLink.label}
            </Button>
          </div>
          <ul
            aria-label={footer.socialLabel}
            className="mt-6 flex justify-center gap-3"
          >
            {footer.socials.slice(0, 3).map((social) => {
              const Icon = socialIcons[social.id] ?? Globe;
              return (
                <li key={social.id} data-drawer-item>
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
    </div>
  );
}
