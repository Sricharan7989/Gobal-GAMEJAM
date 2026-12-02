/** Things a visitor only needs to see once per browser session. */
export type SessionFlag = "intro" | "throne" | "interactHint";

const key = (flag: SessionFlag) => `arena:${flag}`;

// Storage throws when the browser blocks it; then everything counts as unseen.
export function hasSeen(flag: SessionFlag) {
  try {
    return window.sessionStorage.getItem(key(flag)) !== null;
  } catch {
    return false;
  }
}

export function markSeen(flag: SessionFlag) {
  try {
    window.sessionStorage.setItem(key(flag), "1");
  } catch {}
}

export function forgetSeen(flag: SessionFlag) {
  try {
    window.sessionStorage.removeItem(key(flag));
  } catch {}
}
