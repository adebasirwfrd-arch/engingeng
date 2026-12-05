"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile"
      className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-4 gap-1 px-2 pt-2">
        {APP_NAV.map((item) => {
          const active = item.match(pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex min-h-12 flex-col items-center justify-center rounded-2xl px-1 text-[11px] font-semibold transition-colors duration-150",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-current={active ? "page" : undefined}
              >
                <span
                  className={cn(
                    "mb-1 h-1.5 w-1.5 rounded-full transition-colors",
                    active ? "bg-primary" : "bg-transparent"
                  )}
                  aria-hidden
                />
                {item.short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
