import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";

import type { ReactNode } from "react";

import type { TravelType } from "../types/travel";

interface TripSelectionContextType {
  wishlistIds: string[];

  comparisonIds: string[];

  travelType: TravelType;

  setTravelType: (value: TravelType) => void;

  toggleWishlist: (packageId: string) => void;

  toggleComparison: (packageId: string) => void;

  clearComparison: () => void;
}

const TripSelectionContext =
  createContext<TripSelectionContextType | null>(
    null
  );

interface ProviderProps {
  children: ReactNode;
}

export function TripSelectionProvider({
  children,
}: ProviderProps) {
  const [wishlistIds, setWishlistIds] =
    useState<string[]>([]);

  const [comparisonIds, setComparisonIds] =
    useState<string[]>([]);

  const [travelType, setTravelType] =
    useState<TravelType>("Solo");

  const toggleWishlist = useCallback(
    (packageId: string) => {
      setWishlistIds((previous) => {
        if (previous.includes(packageId)) {
          return previous.filter(
            (id) => id !== packageId
          );
        }

        return [...previous, packageId];
      });
    },
    []
  );

  const toggleComparison = useCallback(
    (packageId: string) => {
      setComparisonIds((previous) => {
        if (previous.includes(packageId)) {
          return previous.filter(
            (id) => id !== packageId
          );
        }

        // Maximum 3 packages allowed.

        if (previous.length >= 3) {
          return previous;
        }

        return [...previous, packageId];
      });
    },
    []
  );

  const clearComparison = useCallback(() => {
    setComparisonIds([]);
  }, []);

  const value = useMemo(
    () => ({
      wishlistIds,
      comparisonIds,
      travelType,
      setTravelType,
      toggleWishlist,
      toggleComparison,
      clearComparison,
    }),
    [
      wishlistIds,
      comparisonIds,
      travelType,
      toggleWishlist,
      toggleComparison,
      clearComparison,
    ]
  );

  return (
    <TripSelectionContext.Provider value={value}>
      {children}
    </TripSelectionContext.Provider>
  );
}

export function useTripSelection() {
  const context = useContext(
    TripSelectionContext
  );

  if (!context) {
    throw new Error(
      "useTripSelection must be used inside TripSelectionProvider"
    );
  }

  return context;
}