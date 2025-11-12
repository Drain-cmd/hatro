"use client";

import { ICity } from "@/types/cities";
import { createContext, useContext, ReactNode } from "react";

interface ICitiesContext {
  cities: Record<string, ICity>;
}

const CitiesContext = createContext<ICitiesContext | undefined>(undefined);

interface ClientCitiesProviderProps {
  cities: Record<string, ICity>;
  children: ReactNode;
}

export default function ClientCitiesProvider({
  cities,
  children,
}: ClientCitiesProviderProps) {
  return (
    <CitiesContext.Provider value={{ cities }}>
      {children}
    </CitiesContext.Provider>
  );
}

// Hook to access Cities in client components
export function useCitiesContext() {
  const context = useContext(CitiesContext);
  if (!context) {
    throw new Error(
      "useCitiesContext must be used inside ClientCitiesProvider"
    );
  }
  return context.cities;
}
