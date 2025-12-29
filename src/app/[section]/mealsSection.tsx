"use client";

import { GET } from "@/api/api";
import { useFilter } from "@/context/filterContext";
import { MealResponse } from "@/types/baseMealResponse";
import { Meal } from "@/types/meal";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function MealsSection() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const router = useRouter();
  const { filterType, filterValue } = useFilter();

  useEffect(() => {
    let endpoint = "/filter.php?c=Beef";

    if (filterType === "category" && filterValue) {
      endpoint = `/filter.php?c=${filterValue}`;
    } else if (filterType === "area" && filterValue) {
      endpoint = `/filter.php?a=${filterValue}`;
    }

    setVisibleCards(new Set());
    
    GET<MealResponse>(endpoint).then((data) => {
      setMeals(data.meals ?? []);
    });
  }, [filterType, filterValue]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-meal-id");
            if (id) {
              setVisibleCards((prev) => new Set(prev).add(id));
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "50px",
      }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (!observerRef.current) return;

    const cards = document.querySelectorAll("[data-meal-id]");
    cards.forEach((card) => {
      observerRef.current?.observe(card);
    });

    return () => {
      if (observerRef.current) {
        cards.forEach((card) => {
          observerRef.current?.unobserve(card);
        });
      }
    };
  }, [meals]);

  const getTitle = () => {
    if (filterType === "category" && filterValue) {
      return `${filterValue} dishes`;
    }
    if (filterType === "area" && filterValue) {
      return `${filterValue} cuisine`;
    }
    return "Popular dishes";
  };

  return (
    <section className="px-4 pb-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-2 text-2xl font-semibold text-gray-800">
          {getTitle()}
        </h2>
        <p className="mb-6 text-gray-500">
          {filterType
            ? `Showing ${meals.length} ${filterType === "category" ? "dishes" : "recipes"}`
            : "Hand-picked meals you might love"}
        </p>

        {meals.length === 0 ? (
          <div className="py-20 text-center text-gray-400">
            No meals found
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {meals.map((meal, index) => (
              <div
                key={meal.idMeal}
                data-meal-id={meal.idMeal}
                className={`group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition-all duration-700 hover:shadow-lg ${
                  visibleCards.has(meal.idMeal)
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${(index % 4) * 100}ms`,
                }}
                onClick={() => {
                  router.push(`/recipe/${meal.idMeal}`);
                }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    fill
                    className="object-cover transition group-hover:scale-110"
                  />
                </div>

                <div className="p-3">
                  <h3 className="line-clamp-2 text-sm font-medium text-gray-800">
                    {meal.strMeal}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}