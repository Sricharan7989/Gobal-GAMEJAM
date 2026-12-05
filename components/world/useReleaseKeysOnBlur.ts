import { useEffect } from "react";
import { KEY_MAP } from "./controls";

/** A key released while the window is unfocused never sends keyup, so send it. */
export function useReleaseKeysOnBlur() {
  useEffect(() => {
    const release = () => {
      for (const { keys } of KEY_MAP) {
        for (const code of keys) {
          window.dispatchEvent(new KeyboardEvent("keyup", { code }));
        }
      }
    };

    window.addEventListener("blur", release);
    return () => window.removeEventListener("blur", release);
  }, []);
}
