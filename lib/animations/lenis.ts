import type Lenis from "lenis";
import { classicPath } from "@/lib/content";

// Module-level so event handlers can reach Lenis: child effects run before
// the provider creates it, so context would be empty at mount.
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;

export const isAnchorScrolling = () => Boolean(instance?.userData.anchor);

export function scrollToSection(hash: string, { moveFocus = true } = {}) {
  const target = document.getElementById(hash.slice(1));

  // Absent or hidden means the visitor is on another route.
  if (!target || target.getClientRects().length === 0) {
    // No router outside React; a full load also rebuilds the scroll triggers.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`${classicPath}${hash}`);
    return;
  }

  // The navbar offset comes from scroll-margin-top, which Lenis honours.
  if (instance) instance.scrollTo(target, { userData: { anchor: true } });
  else target.scrollIntoView();

  window.history.replaceState(null, "", hash);

  if (moveFocus) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
}

export function handleAnchorClick(event: MouseEvent) {
  const modified =
    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (event.defaultPrevented || event.button !== 0 || modified) return;
  if (!(event.target instanceof Element)) return;

  const hash = event.target.closest('a[href^="#"]')?.getAttribute("href");
  if (!hash || hash.length < 2) return;

  event.preventDefault();
  scrollToSection(hash);
}
