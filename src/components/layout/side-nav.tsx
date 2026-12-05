"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ReactNode> = {
  "/dashboard": (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  "/syllabus": (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path d="M6 4h9l3 3v13H6V4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 10h6M9 14h6M9 18h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  "/practice": (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 9.5v5l4.5-2.5L10 9.5Z" fill="currentColor" />
    </svg>
  ),
  "/settings": (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.1l1.6 1.6M17.5 15.3l1.6 1.6M3.5 12h2.2M18.3 12h2.2M4.9 16.9l1.6-1.6M17.5 8.7l1.6-1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
};

export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:z-40 md:flex md:w-64 md:flex-col md:border-r md:border-sidebar-border md:bg-sidebar md:shadow-[4px_0_24px_rgba(0,0,0,0.03)]">
      <div className="flex h-16 items-center gap-3 px-5">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-primary-foreground shadow-[0_6px_14px_rgba(0,170,19,0.3)]">
          EC
        </span>
        <div>
          <p className="text-base font-bold tracking-tight">ExamCoach</p>
          <p className="text-xs font-medium text-muted-foreground">
            Belajar tiap hari
          </p>
        </div>
      </div>

      <nav aria-label="Main" className="flex flex-1 flex-col gap-1.5 px-3 pt-2">
        {APP_NAV.map((item) => {
          const active = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold transition-colors duration-150",
                active
                  ? "bg-[hsl(var(--soft-green))] text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              aria-current={active ? "page" : undefined}
            >
              <span className={cn(active ? "text-primary" : "text-muted-foreground")}>
                {ICONS[item.href]}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="m-3 rounded-2xl soft-green p-4">
        <p className="text-xs font-semibold text-primary">Daily push</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Speak + write every session. Like a trip: finish the route.
        </p>
      </div>
    </aside>
  );
}
