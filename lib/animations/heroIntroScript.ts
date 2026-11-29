declare global {
  interface Window {
    heroFailsafe?: number;
  }
}

export const BOOT_KEY = "booted";

/*
 * Runs during HTML parsing, before first paint. It must stay dependency-free
 * ES5. The timeout restores the hero if the app bundle never takes over.
 */
export const heroIntroScript = `(function () {
  var root = document.documentElement;
  var seen = true;
  try { seen = !!sessionStorage.getItem("${BOOT_KEY}"); } catch (e) {}
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var deepLink = location.hash && location.hash !== "#home";
  root.setAttribute("data-intro", "pending");
  if (!seen && !reduce && !deepLink) root.setAttribute("data-boot", "pending");
  window.heroFailsafe = setTimeout(function () {
    root.removeAttribute("data-intro");
    root.removeAttribute("data-boot");
  }, 5000);
})();`;
