import React, { createContext, useContext, useState, useCallback } from "react";
import { eq } from "drizzle-orm";
import { db } from "../db/client";
import { appSettings } from "../db/schema";

interface SeasonYearContextType {
  selectedYear: number;
  setSelectedYear: (year: number) => void;
}

const SeasonYearContext = createContext<SeasonYearContextType>({
  selectedYear: new Date().getFullYear(),
  setSelectedYear: () => {},
});

export function SeasonYearProvider({
  initialYear,
  children,
}: {
  initialYear: number;
  children: React.ReactNode;
}) {
  const [selectedYear, setSelectedYearState] = useState(initialYear);

  const setSelectedYear = useCallback((year: number) => {
    setSelectedYearState(year);
    const settings = db.select().from(appSettings).get();
    if (settings) {
      db.update(appSettings)
        .set({ selectedSeasonYear: year })
        .where(eq(appSettings.id, settings.id))
        .run();
    }
  }, []);

  return (
    <SeasonYearContext.Provider value={{ selectedYear, setSelectedYear }}>
      {children}
    </SeasonYearContext.Provider>
  );
}

export function useSeasonYear() {
  return useContext(SeasonYearContext);
}
