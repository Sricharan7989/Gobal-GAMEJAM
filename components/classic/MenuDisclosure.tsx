"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";

interface MenuDisclosureProps {
  children: ReactNode;
  className: string;
}

/** A native <details> that also closes on Escape and after following a link. */
export default function MenuDisclosure(props: MenuDisclosureProps) {
  const closeOnLink = (event: MouseEvent<HTMLDetailsElement>) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      event.currentTarget.open = false;
    }
  };

  const closeOnEscape = (event: KeyboardEvent<HTMLDetailsElement>) => {
    if (event.key !== "Escape" || !event.currentTarget.open) return;
    event.currentTarget.open = false;
    event.currentTarget.querySelector("summary")?.focus();
  };

  return <details {...props} onClick={closeOnLink} onKeyDown={closeOnEscape} />;
}
