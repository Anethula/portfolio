import { useSyncExternalStore } from "react";

export function mediaHook(query) {
  const media = window.matchMedia(query);
  function subscribe(update) {
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }

  return function useMedia() {
    return useSyncExternalStore(subscribe, () => media.matches);
  };
}

export const useReducedMotion = mediaHook("(prefers-reduced-motion: reduce)");
