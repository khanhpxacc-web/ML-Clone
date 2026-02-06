"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface CompareContextType {
  compareList: string[];
  addToCompare: (id: string) => boolean;
  removeFromCompare: (id: string) => void;
  isInCompare: (id: string) => boolean;
  clearCompare: () => void;
  maxCompare: number;
}

const MAX_COMPARE = 3;

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareList, setCompareList] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load compare list from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("meeyland-compare");
    if (stored) {
      try {
        setCompareList(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse compare list:", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever compare list changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("meeyland-compare", JSON.stringify(compareList));
    }
  }, [compareList, isLoaded]);

  const addToCompare = (id: string): boolean => {
    if (compareList.includes(id)) return true;
    if (compareList.length >= MAX_COMPARE) return false;
    setCompareList((prev) => [...prev, id]);
    return true;
  };

  const removeFromCompare = (id: string) => {
    setCompareList((prev) => prev.filter((item) => item !== id));
  };

  const isInCompare = (id: string) => compareList.includes(id);

  const clearCompare = () => {
    setCompareList([]);
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        addToCompare,
        removeFromCompare,
        isInCompare,
        clearCompare,
        maxCompare: MAX_COMPARE,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
