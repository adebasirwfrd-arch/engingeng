import { MobileTabBar } from "./mobile-tab-bar";
import { SideNav } from "./side-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh text-foreground">
      <SideNav />
      <div className="md:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center border-b border-border/80 bg-card/90 px-4 shadow-sm backdrop-blur-md md:hidden">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-[11px] font-bold text-primary-foreground">
              EC
            </span>
            <span className="text-sm font-bold tracking-tight">ExamCoach</span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-5 sm:px-6 sm:pt-7 md:pb-10 md:pt-8">
          {children}
        </main>
      </div>
      <MobileTabBar />
    </div>
  );
}
