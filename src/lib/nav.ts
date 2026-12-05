export type NavItem = {
  href: string;
  label: string;
  /** Short label for mobile tab bar */
  short: string;
  match: (pathname: string) => boolean;
};

/**
 * Only routes that exist. Calendar deferred until Phase B (no dead nav).
 */
export const APP_NAV: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    short: "Home",
    match: (p) => p === "/dashboard" || p === "/",
  },
  {
    href: "/syllabus",
    label: "Syllabus",
    short: "Syllabus",
    match: (p) => p.startsWith("/syllabus") || p.startsWith("/path"),
  },
  {
    href: "/practice",
    label: "Practice",
    short: "Practice",
    match: (p) =>
      p.startsWith("/practice") ||
      p.startsWith("/srs") ||
      p.startsWith("/speaking") ||
      p.startsWith("/conversation") ||
      p.startsWith("/writing") ||
      p.startsWith("/test-sim"),
  },
  {
    href: "/settings",
    label: "Settings",
    short: "Settings",
    match: (p) => p.startsWith("/settings"),
  },
];
