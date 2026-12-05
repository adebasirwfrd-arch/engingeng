export function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const EASE_OUT = "power2.out";
export const EASE_SOFT = "power3.out";
