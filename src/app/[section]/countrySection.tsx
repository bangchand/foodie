"use client";

import { GET } from "@/api/api";
import { AREA_TO_COUNTRY } from "@/lib/areaToCountry";
import { MealResponse } from "@/types/baseMealResponse";
import { Meal } from "@/types/meal";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useFilter } from "@/context/filterContext";

export default function CountrySection() {
  const [areas, setAreas] = useState<Meal[]>([]);
  const { filterType, filterValue, setFilter } = useFilter();

  const active = filterType === "area" ? filterValue : null;

  useEffect(() => {
    GET<MealResponse>("/list.php?a=list").then((data) => {
      setAreas(data.meals ?? []);
    });
  }, []);

  const handleClick = (area: string) => {
    if (active === area) {
      setFilter(null, null);
    } else {
      setFilter("area", area);
    }
  };

  return (
    <section className="pb-7 px-4 md:px-8">
      <div className="relative max-w-7xl mx-auto">
        <h2 className="mb-2 text-2xl font-semibold text-gray-800">
          Craving dishes from around the world?
        </h2>
        <div className="flex gap-4 overflow-x-auto scroll-smooth pb-2 no-scrollbar">
          {areas.map((area) => {
            const countryCode = AREA_TO_COUNTRY[area.strArea]?.toLowerCase();
            const isActive = active === area.strArea;

            return (
              <button
                key={area.strArea}
                onClick={() => handleClick(area.strArea)}
                className={`flex min-w-32.5 items-center gap-2 rounded-2xl px-4 py-2 shadow-sm ring-1 transition hover:scale-105 hover:shadow-md active:scale-95 ${
                  isActive
                    ? "bg-emerald-500 text-white ring-emerald-500"
                    : "bg-white text-gray-800 ring-black/5"
                }`}
              >
                {countryCode && (
                  <Image
                    width={1000}
                    height={1000}
                    src={`https://flagcdn.com/w40/${countryCode}.png`}
                    alt={area.strArea}
                    className="h-5 w-7 rounded"
                  />
                )}
                <span className="text-sm font-medium">{area.strArea}</span>
              </button>
            );
          })}
        </div>
        <div className="pointer-events-none absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-white" />
      </div>
    </section>
  );
}