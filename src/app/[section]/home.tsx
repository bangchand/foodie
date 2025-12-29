"use client";

import { GET } from "@/api/api";
import { MealResponse } from "@/types/baseMealResponse";
import { Meal } from "@/types/meal";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function HomeSection() {
  const [randomMeal, setRandomMeal] = useState<Meal | null>(null);

  useEffect(() => {
    GET<MealResponse>("/random.php").then((data) => {
      setRandomMeal(data.meals?.[0] ?? null);
    });
  }, []);

  return (
    <section className="px-4 pb-12 md:px-8">
      <div className="relative overflow-hidden rounded-b-3xl bg-emerald-100">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="relative z-10 flex flex-col justify-center sm:items-center md:items-start">
              <h1 className="mb-4 text-3xl sm:text-4xl font-bold md:text-5xl">
                Welcome to <span className="text-emerald-400">Foodie</span> 🍳
              </h1>

              <p className="mb-8 max-w-md text-lg text-gray-700 sm:text-center md:text-left">
                What are you feeling to cook today? Discover delicious meals
                instantly.
              </p>

              <div className="flex max-w-md overflow-hidden rounded-xl bg-white shadow-lg">
                <input
                  type="text"
                  placeholder="Enter a recipe name..."
                  className="w-full px-4 py-3 text-gray-700 outline-none"
                />
                <button className="bg-emerald-400 px-6 font-semibold text-white transition hover:bg-emerald-300">
                  Search
                </button>
              </div>
            </div>

            <div className="relative flex justify-center md:justify-end">
              <div className="absolute -right-10 top-1/2 -z-0 size-96 -translate-y-1/2 rotate-45 rounded-3xl bg-emerald-500 md:size-96" />

              {randomMeal && (
                <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl">
                  <Image
                    src={randomMeal.strMealThumb}
                    alt={randomMeal.strMeal}
                    width={420}
                    height={420}
                    className="object-cover"
                    priority
                  />

                  <div className="absolute bottom-0 flex w-full items-center justify-between bg-black/40 p-4 text-white">
                    <div>
                      <p className="text-lg font-semibold">
                        {randomMeal.strMeal}
                      </p>
                      <p className="text-sm text-white/80">
                        {randomMeal.strCategory}
                      </p>
                    </div>

                    {randomMeal.strSource && (
                      <a
                        href={randomMeal.strSource}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-full bg-white/10 p-2 transition hover:bg-white/20"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 17L17 7m0 0H7m10 0v10"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
