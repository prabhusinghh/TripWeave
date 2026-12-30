import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";

import type { ReactNode } from "react";

import {
  View,
  ActivityIndicator,
  Text,
} from "react-native";

import type { TravelType } from "../types/travel";

import {
  loadWishlist,
  saveWishlist,
} from "../storage/wishlistStorage";

import { colors } from "../theme";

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

  const [isHydrated, setIsHydrated] =
    useState(false);

  const [storageAvailable, setStorageAvailable] =
    useState(false);

  const writeQueue = useRef<Promise<void>>(
    Promise.resolve()
  );

  // Load the previously saved wishlist.

  useEffect(() => {
    let active = true;

    async function initializeWishlist() {
      try {
        const savedIds = await loadWishlist();

        if (active) {
          setWishlistIds(savedIds);
          setStorageAvailable(true);
        }
      } catch (error) {
        console.warn(
          "Unable to load wishlist:",
          error
        );
      } finally {
        if (active) {
          setIsHydrated(true);
        }
      }
    }

    initializeWishlist();

    return () => {
      active = false;
    };
  }, []);

  // Save after wishlist updates.

  useEffect(() => {
    if (!isHydrated || !storageAvailable) {
      return;
    }

    const snapshot = [...wishlistIds];

    writeQueue.current = writeQueue.current
      .then(() => saveWishlist(snapshot))
      .catch((error) => {
        console.warn(
          "Unable to save wishlist:",
          error
        );
      });
  }, [
    wishlistIds,
    isHydrated,
    storageAvailable,
  ]);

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

  if (!isHydrated) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text
          style={{
            marginTop: 14,
            color: colors.muted,
          }}
        >
          Loading TripWeave...
        </Text>
      </View>
    );
  }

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