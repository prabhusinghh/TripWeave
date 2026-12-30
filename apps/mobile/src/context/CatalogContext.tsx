import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";

import {
  View,
  Text,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import type {
  TravelPackage,
} from "../types/travel";

import {
  fetchPackages,
} from "../services/packageApi";

import {
  colors,
  spacing,
  radius,
} from "../theme";

interface CatalogContextType {
  packages: TravelPackage[];
}

const CatalogContext =
  createContext<CatalogContextType | null>(
    null
  );

interface Props {
  children: ReactNode;
}

export function CatalogProvider({
  children,
}: Props) {
  const [packages, setPackages] =
    useState<TravelPackage[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [attempt, setAttempt] =
    useState(0);

  useEffect(() => {
    let active = true;

    const controller =
      new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 10000);

    async function loadCatalog() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchPackages(
          controller.signal
        );

        if (active) {
          setPackages(data);
        }
      } catch (error) {
        if (active) {
          setError(
            controller.signal.aborted
              ? "Connection timed out"
              : error instanceof Error
                ? error.message
                : "Unable to load packages"
          );
        }
      } finally {
        clearTimeout(timeout);

        if (active) {
          setLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      active = false;

      clearTimeout(timeout);

      controller.abort();
    };
  }, [attempt]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text style={styles.heading}>
          Loading travel packages...
        </Text>

        <Text style={styles.description}>
          Connecting to the TripWeave server.
        </Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>
          Unable to connect
        </Text>

        <Text style={styles.description}>
          {error}
        </Text>

        <Text style={styles.description}>
          Check that the backend is running
          and both devices are connected
          to the same Wi-Fi network.
        </Text>

        <Pressable
          accessibilityRole="button"
          style={styles.button}
          onPress={() =>
            setAttempt((previous) =>
              previous + 1
            )
          }
        >
          <Text style={styles.buttonText}>
            Retry Connection
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <CatalogContext.Provider
      value={{ packages }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const context = useContext(CatalogContext);

  if (!context) {
    throw new Error(
      "useCatalog must be used inside CatalogProvider"
    );
  }

  return context;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
    gap: spacing.md,
  },

  heading: {
    fontSize: 23,
    fontWeight: "800",
    color: colors.primary,
    textAlign: "center",
  },

  description: {
    color: colors.muted,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },

  button: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.sm,
  },

  buttonText: {
    color: colors.surface,
    fontWeight: "700",
  },
});