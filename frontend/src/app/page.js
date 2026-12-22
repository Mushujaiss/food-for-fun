"use client";

import AppShell from "@/components/AppShell";

const METRIC_CARDS = [
  {
    label: "Daily Calories",
    value: "1,640",
    target: "/ 2,200 kcal",
    percent: 75,
    icon: "local_fire_department",
    accent: "bg-energy-orange/15 text-energy-orange",
    bar: "bg-energy-orange",
  },
  {
    label: "Protein",
    value: "128g",
    target: "/ 165g",
    percent: 78,
    icon: "fitness_center",
    accent: "bg-primary/15 text-primary",
    bar: "bg-primary",
  },
  {
    label: "Carbohydrates",
    value: "185g",
    target: "/ 248g",
    percent: 74,
    icon: "grain",
    accent: "bg-recovery-purple/15 text-recovery-purple",
    bar: "bg-recovery-purple",
  },
  {
    label: "Hydration",
    value: "2.4L",
    target: "/ 3.0L",
    percent: 80,
    icon: "water_drop",
    accent: "bg-hydration-cyan/15 text-hydration-cyan",
    bar: "bg-hydration-cyan",
  },
];

const TODAY_MEALS = [
  {
    slot: "Breakfast · 08:15",
    name: "Masala Oats with Almonds & Chia",
    kcal: 420,
    macros: "18g P · 54g C · 14g F",
    status: "Logged",
  },
  {
    slot: "Lunch · 13:00",
    name: "Grilled Paneer Tikka Quinoa Bowl",
    kcal: 640,
    macros: "42g P · 62g C · 22g F",
    status: "Logged",
  },
  {
    slot: "Snack · 16:30",
    name: "Greek Yogurt & Roasted Makhana",
    kcal: 240,
    macros: "16g P · 24g C · 8g F",
    status: "Logged",
  },
  {
    slot: "Dinner · 20:00",
    name: "Moong Dal Chilla with Mint Chutney",
    kcal: 340,
    macros: "22g P · 45g C · 7g F",
    status: "Planned",
  },
];

export default function DashboardPage() {
  return (
    <AppShell
      title="Main Dashboard"
      subtitle="Today's nutritional intake, macro balance, and meal schedule"
    >
      <div className="flex flex-col gap-6">
        {/* Top Metric Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {METRIC_CARDS.map((card) => (
            <div
              key={card.label}
              className="rounded-3xl bg-surface-container-lowest p-6 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.04)] flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-on-surface-variant">
                  {card.label}
                </span>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl ${card.accent}`}
                >
                  <span className="material-symbols-outlined text-xl">
                    {card.icon}
                  </span>
                </div>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-extrabold text-on-surface">
                  {card.value}
                </span>
                <span className="text-xs text-on-surface-variant">
                  {card.target}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-surface-container-low overflow-hidden">
                <div
                  className={`h-full rounded-full ${card.bar}`}
                  style={{ width: `${card.percent}%` }}
                />
              </div>
            </div>
          ))}
        </section>

        {/* Today's Meal Schedule */}
        <section className="rounded-3xl bg-surface-container-lowest p-7 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.04)] flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-on-surface">
                Today&apos;s Meal Schedule
              </h2>
              <p className="text-xs text-on-surface-variant">
                4 meals · 1,640 kcal total
              </p>
            </div>
            <span className="rounded-full bg-secondary-container px-3 py-1 text-xs font-bold text-forest-deep">
              On Track
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TODAY_MEALS.map((meal) => (
              <div
                key={meal.name}
                className="flex items-center justify-between gap-4 rounded-2xl bg-surface-container-low p-4"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-[11px] font-semibold text-primary uppercase tracking-wide">
                    {meal.slot}
                  </span>
                  <span className="text-sm font-bold text-on-surface truncate">
                    {meal.name}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {meal.macros}
                  </span>
                </div>
                <div className="flex flex-col items-end shrink-0 gap-1">
                  <span className="font-display text-base font-bold text-on-surface">
                    {meal.kcal} kcal
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      meal.status === "Logged"
                        ? "bg-primary/15 text-primary"
                        : "bg-tertiary-fixed text-on-tertiary-fixed"
                    }`}
                  >
                    {meal.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
