"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type FilterType = "category" | "area" | null;

type FilterContextType = {
  filterType: FilterType;
  filterValue: string | null;
  setFilter: (type: FilterType, value: string | null) => void;
  clearFilter: () => void;
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

FilterContext.displayName = "FilterContext";

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filterType, setFilterType] = useState<FilterType>(null);
  const [filterValue, setFilterValue] = useState<string | null>(null);

  const setFilter = (type: FilterType, value: string | null) => {
    setFilterType(type);
    setFilterValue(value);
  };

  const clearFilter = () => {
    setFilterType(null);
    setFilterValue(null);
  };

  return (
    <FilterContext.Provider
      value={{ filterType, filterValue, setFilter, clearFilter }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilter must be used within FilterProvider");
  }
  return context;
}