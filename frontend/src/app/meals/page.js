"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";

const CATEGORIES = ["All", "High Protein", "Low Carb", "Balanced", "Vegan"];

const MEALS = [
  {
    name: "Grilled Paneer Tikka Quinoa Bowl",
    category: "High Protein",
    kcal: 640,
    protein: "42g",
    carbs: "62g",
    fats: "22g",
    prep: "20 min",
  },
  {
    name: "Tandoori Chicken & Avocado Salad",
    category: "Low Carb",
    kcal: 510,
    protein: "46g",
    carbs: "18g",
    fats: "28g",
    prep: "15 min",
  },
  {
    name: "Moong Dal Chilla with Mint Chutney",
    category: "Vegan",
    kcal: 340,
    protein: "22g",
    carbs: "45g",
    fats: "7g",
    prep: "15 min",
  },
  {
    name: "Masala Oats with Almonds & Chia",
    category: "Balanced",
    kcal: 420,
    protein: "18g",
    carbs: "54g",
    fats: "14g",
    prep: "10 min",
  },
  {
    name: "Palak Tofu & Brown Rice",
    category: "Vegan",
    kcal: 490,
    protein: "28g",
    carbs: "58g",
    fats: "15g",
    prep: "25 min",
  },
  {
    name: "Egg Bhurji & Multigrain Toast",
    category: "High Protein",
    kcal: 460,
    protein: "32g",
    carbs: "36g",
    fats: "20g",
    prep: "12 min",
  },
];

export default function MealsPage() {
  const [selected, setSelected] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = MEALS.filter((m) => {
    const matchCat = selected === "All" || m.category === selected;
    const matchQuery = m.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <AppShell
      title="Meal Discovery"
      subtitle="Explore macro-balanced Indian and global meals tailored to your goals"
    >
      <div className="flex flex-col gap-6">
        {/* Search & Filter */}
        <div className="rounded-3xl bg-surface-container-lowest p-5 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.04)] flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search meals..."
              className="w-full rounded-2xl bg-surface-container-low pl-11 pr-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelected(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selected === cat
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Meal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((meal) => (
            <div
              key={meal.name}
              className="rounded-3xl bg-surface-container-lowest p-6 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-secondary-container px-3 py-1 text-[11px] font-bold text-forest-deep">
                    {meal.category}
                  </span>
                  <span className="text-xs text-on-surface-variant font-medium">
                    {meal.prep}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-on-surface mt-1">
                  {meal.name}
                </h3>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-outline-variant/30">
                <div className="flex gap-3 text-xs text-on-surface-variant">
                  <span>P: {meal.protein}</span>
                  <span>C: {meal.carbs}</span>
                  <span>F: {meal.fats}</span>
                </div>
                <span className="font-display text-sm font-extrabold text-primary">
                  {meal.kcal} kcal
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

