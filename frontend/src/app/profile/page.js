"use client";

import AppShell from "@/components/AppShell";

const BADGES = [
  {
    title: "14-Day Consistency Master",
    desc: "Logged 100% of daily nutritional inputs consecutively",
    icon: "local_fire_department",
    accent: "bg-energy-orange/15 text-energy-orange",
  },
  {
    title: "Hydration Hero (30 Days 100%)",
    desc: "Maintained >2.8L hydration quota every single day",
    icon: "water_drop",
    accent: "bg-hydration-cyan/15 text-hydration-cyan",
  },
  {
    title: "Macro Balance Champion",
    desc: "Met 30/45/25 protein ratio within 3% tolerance band",
    icon: "balance",
    accent: "bg-secondary-container text-forest-deep",
  },
];

export default function ProfilePage() {
  return (
    <AppShell
      title="Profile & Health Summary"
      subtitle="Biometrics, connected devices, and mastery milestones"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Connected Devices */}
        <section className="rounded-3xl bg-surface-container-lowest p-7 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.04)] flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-on-surface">
              Connected Devices
            </h2>
            <span className="text-xs font-bold text-primary">1 Active</span>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-surface-container-low p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <span className="material-symbols-outlined text-2xl">scale</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-on-surface">
                    Withings Body Comp
                  </span>
                  <span className="h-2 w-2 rounded-full bg-primary-container" />
                </div>
                <span className="text-xs text-on-surface-variant">
                  Weight, Lean Mass &amp; Vascular Age
                </span>
              </div>
            </div>
            <span className="text-xs text-on-surface-variant font-medium">
              Today 06:45
            </span>
          </div>
        </section>

        {/* Milestones & Mastery */}
        <section className="rounded-3xl bg-surface-container-lowest p-7 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.04)] flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-xl">
                  military_tech
                </span>
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-on-surface">
                  Milestones &amp; Mastery
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Adherence &amp; biometric goals achieved
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-primary">
              3 Active Badges
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {BADGES.map((badge) => (
              <div
                key={badge.title}
                className="flex items-center gap-4 rounded-2xl bg-surface-container-low p-4"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${badge.accent}`}
                >
                  <span className="material-symbols-outlined text-2xl">
                    {badge.icon}
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-on-surface truncate">
                    {badge.title}
                  </span>
                  <span className="text-xs text-on-surface-variant truncate">
                    {badge.desc}
                  </span>
                </div>
                <span className="material-symbols-outlined text-lg text-primary ml-auto">
                  check_circle
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

