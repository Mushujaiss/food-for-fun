"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch from the Python API we just converted
    fetch("http://localhost:8080/api/indian-meals")
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch from Python API:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-2">
          Food for <span className="text-green-600">Fun</span> (Next.js Edition)
        </h1>
        <p className="text-gray-600 text-lg">
          Microservices Architecture: Next.js + Tailwind + Python API
        </p>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Available Meals</h2>
          <span className="bg-indigo-100 text-indigo-800 text-sm font-semibold px-3 py-1 rounded-full">
            {meals.length} Results
          </span>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">
            <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            Connecting to Python API...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {meals.map((meal) => (
              <div
                key={meal.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div
                  className={`h-24 rounded-xl flex items-center justify-center text-5xl mb-4 ${
                    meal.type === "veg"
                      ? "bg-gradient-to-br from-green-100 to-green-200"
                      : "bg-gradient-to-br from-red-100 to-red-200"
                  }`}
                >
                  {meal.emoji}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
                  {meal.region}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
                  {meal.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                  {meal.description}
                </p>
                <div className="flex justify-between items-center text-xs font-medium text-gray-500">
                  <span className="bg-gray-100 px-2 py-1 rounded-md">
                    🔥 {meal.macros.calories} kcal
                  </span>
                  <span className="bg-gray-100 px-2 py-1 rounded-md">
                    💪 {meal.macros.protein}g
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
