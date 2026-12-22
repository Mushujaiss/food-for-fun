"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const PLAN = {
  Mon: [
    { slot: "Breakfast", meal: "Masala Oats with Almonds & Chia", kcal: 420 },
    { slot: "Lunch", meal: "Grilled Paneer Tikka Quinoa Bowl", kcal: 640 },
    { slot: "Snack", meal: "Greek Yogurt & Roasted Makhana", kcal: 240 },
    { slot: "Dinner", meal: "Moong Dal Chilla with Mint Chutney", kcal: 340 },
  ],
  Tue: [
    { slot: "Breakfast", meal: "Egg Bhurji & Multigrain Toast", kcal: 460 },
    { slot: "Lunch", meal: "Tandoori Chicken & Avocado Salad", kcal: 510 },
    { slot: "Snack", meal: "Sprouts Chaat", kcal: 210 },
    { slot: "Dinner", meal: "Palak Tofu & Brown Rice", kcal: 490 },
  ],
};

export default function PlannerPage() {
  const [activeDay, setActiveDay] = useState("Mon");
  const slots = PLAN[activeDay] || PLAN.Mon;

  return (
    <AppShell
      title="Weekly Meal Planner"
      subtitle="Plan and balance your weekly meals against daily macro targets"
    >
      <div className="flex flex-col gap-6">
        {/* Day Selector */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {DAYS.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`rounded-2xl px-5 py-3 text-sm font-bold transition-colors ${
                activeDay === day
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low"
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Meal Slots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {slots.map((item) => (
            <div
              key={item.slot}
              className="rounded-3xl bg-surface-container-lowest p-6 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.04)] flex items-center justify-between gap-4"
            >
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-primary uppercase tracking-wide">
                  {item.slot}
                </span>
                <span className="font-display text-base font-bold text-on-surface">
                  {item.meal}
                </span>
              </div>
              <span className="rounded-full bg-surface-container-low px-3.5 py-1.5 text-xs font-bold text-on-surface">
                {item.kcal} kcal
              </span>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

