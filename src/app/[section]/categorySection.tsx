"use client";

import { GET } from "@/api/api";
import { MealResponse } from "@/types/baseMealResponse";
import { Meal } from "@/types/meal";
import { useEffect, useState } from "react";
import { useFilter } from "@/context/filterContext";

export default function CategorySection() {
  const [categories, setCategories] = useState<Meal[]>([]);
  const { filterType, filterValue, setFilter } = useFilter();

  const active = filterType === "category" ? filterValue : null;

  useEffect(() => {
    GET<MealResponse>("/list.php?c=list").then((data) => {
      setCategories(data.meals ?? []);
    });
  }, []);

  const handleClick = (category: string) => {
    if (active === category) {
      setFilter(null, null);
    } else {
      setFilter("category", category);
    }
  };

  return (
    <section className="px-4 md:px-8 pb-7">
      <div className="max-w-7xl mx-auto">
        <h2 className="mb-2 text-2xl font-semibold text-gray-800">
          What are you in the mood for?
        </h2>
        <div className="relative">
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
            {categories.map((cat) => {
              const isActive = active === cat.strCategory;

              return (
                <button
                  key={cat.strCategory}
                  onClick={() => handleClick(cat.strCategory)}
                  className={`
                    whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium
                    transition
                    ${
                      isActive
                        ? "bg-emerald-500 text-white shadow"
                        : "bg-white text-gray-700 ring-1 ring-black/5 hover:bg-emerald-50"
                    }
                `}
                >
                  {cat.strCategory}
                </button>
              );
            })}
          </div>

          <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-white" />
        </div>
      </div>
    </section>
  );
}