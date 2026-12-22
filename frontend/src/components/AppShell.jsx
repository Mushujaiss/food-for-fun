"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: "dashboard" },
  { href: "/meals", label: "Meal Discovery", icon: "restaurant_menu" },
  { href: "/planner", label: "Weekly Planner", icon: "calendar_month" },
  { href: "/profile", label: "Profile & Health", icon: "person" },
];

export default function AppShell({ title, subtitle, children }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-surface text-on-surface">
      {/* Persistent Left Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col justify-between bg-surface-container-lowest border-r border-outline-variant/40 p-6">
        <div className="flex flex-col gap-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-on-primary">
              <span className="material-symbols-outlined text-2xl">eco</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-extrabold tracking-tight text-on-surface">
                NutriSmart
              </span>
              <span className="text-xs font-medium text-on-surface-variant">
                Health Platform
              </span>
            </div>
          </Link>

          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-primary text-on-primary shadow-sm"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="rounded-2xl bg-surface-container-low p-4">
          <div className="flex items-center gap-2 text-primary font-semibold text-xs mb-1">
            <span className="material-symbols-outlined text-base">verified</span>
            <span>Daily Target Active</span>
          </div>
          <p className="text-xs text-on-surface-variant">
            2,200 kcal · 30/45/25 macro split
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-surface/85 backdrop-blur-md border-b border-outline-variant/30 px-6 py-4">
          <div>
            <h1 className="font-display text-xl md:text-2xl font-bold text-on-surface">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs md:text-sm text-on-surface-variant">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/meals"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-forest-deep transition-colors"
            >
              <span className="material-symbols-outlined text-base">add</span>
              Log Meal
            </Link>
            <Link
              href="/profile"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-container text-forest-deep font-bold text-sm"
              title="Profile & Health Summary"
            >
              NS
            </Link>
          </div>
        </header>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 flex justify-around bg-surface-container-lowest border-t border-outline-variant/40 py-2">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold ${
                  active ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                <span className="material-symbols-outlined text-xl">
                  {item.icon}
                </span>
                <span>{item.label.split(" ")[0]}</span>
              </Link>
            );
          })}
        </nav>

        <main className="flex-1 p-6 pb-24 md:pb-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

