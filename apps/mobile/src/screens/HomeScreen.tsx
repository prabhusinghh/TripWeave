import { useState, useMemo } from "react";

import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import type {
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import PackageCard from "../components/PackageCard";

import TravelTypeSelector from "../components/TravelTypeSelector";

import PackageFiltersModal from "../components/PackageFiltersModal";

import {
  useCatalog,
} from "../context/CatalogContext";

import { colors, spacing, radius } from "../theme";

import type {
  ExploreStackParamList,
} from "../navigation/types";

import {
  defaultFilters,
} from "../types/filters";

import type {
  PackageFilters,
} from "../types/filters";

import {
  useDebouncedValue,
} from "../hooks/useDebouncedValue";

import {
  filterPackages,
} from "../utils/filterPackages";
import PackageActions from "../components/PackageActions";

import {
  useTripSelection,
} from "../context/TripSelectionContext";

type Props = NativeStackScreenProps<
  ExploreStackParamList,
  "Home"
>;

export default function HomeScreen({
  navigation,
}: Props) {
  const { packages } = useCatalog();
  const {
  travelType,
  setTravelType,
  wishlistIds,
  comparisonIds,
} = useTripSelection();

  const [searchQuery, setSearchQuery] =
    useState("");

  const [filters, setFilters] =
    useState<PackageFilters>({
      ...defaultFilters,
    });

  const [showFilters, setShowFilters] =
    useState(false);

  const debouncedSearch =
    useDebouncedValue(searchQuery, 300);

  // Derive filtered data using useMemo.

  const displayedPackages = useMemo(() => {
  return filterPackages(
    packages,
    debouncedSearch,
    travelType,
    filters
  );
}, [
  packages,
  debouncedSearch,
  travelType,
  filters,
]);

  const activeFilterCount = [
    filters.maxBudget !== null,
    filters.maxDays !== null,
    filters.stayType !== "any",
    filters.mealType !== "any",
    filters.sortBy !== "recommended",
  ].filter(Boolean).length;

  function clearFilters() {
    setFilters({ ...defaultFilters });
    setSearchQuery("");
  }

  return (
    <SafeAreaView
      edges={["top"]}
      style={styles.container}
    >
      <FlatList
        data={displayedPackages}

        keyExtractor={(item) => item.id}

        extraData={travelType}

        keyboardShouldPersistTaps="handled"

        keyboardDismissMode="on-drag"

        renderItem={({ item }) => (
          <View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`View details for ${item.title}`}
              onPress={() =>
                navigation.push("PackageDetails", {
                  packageId: item.id,
                  travelType,
                })
              }
            >
              <PackageCard
                trip={item}
                travelType={travelType}
              />

              <View style={styles.detailsButton}>
                <Text style={styles.detailsButtonText}>
                  View Package Details
                </Text>
              </View>
            </Pressable>

            <PackageActions packageId={item.id} />
          </View>
        )}

        contentContainerStyle={styles.content}

        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}

        showsVerticalScrollIndicator={false}

        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.logo}>
              TripWeave
            </Text>

            <Text style={styles.subtitle}>
              Your trip. Your people. Your budget.
            </Text>

            <Text style={styles.heading}>
              Find your next getaway
            </Text>
            <View style={styles.quickActions}>
  <Pressable
    accessibilityRole="button"
    style={styles.quickButton}
    onPress={() =>
      navigation.navigate("Wishlist")
    }
  >
    <Text style={styles.quickButtonText}>
      ♥ Wishlist ({wishlistIds.length})
    </Text>
  </Pressable>

  <Pressable
    accessibilityRole="button"
    disabled={comparisonIds.length < 2}
    accessibilityState={{
      disabled: comparisonIds.length < 2,
    }}
    style={[
      styles.quickButton,

      comparisonIds.length < 2 &&
        styles.disabledButton,
    ]}
    onPress={() =>
      navigation.navigate("Compare")
    }
  >
    <Text style={styles.quickButtonText}>
      Compare ({comparisonIds.length}/3)
    </Text>
  </Pressable>
</View>

            <View style={styles.searchRow}>
              <View style={styles.searchBox}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search destinations..."
                  placeholderTextColor={colors.muted}
                  value={searchQuery}
                  accessibilityLabel="Search packages"
                  onChangeText={setSearchQuery}
                  returnKeyType="search"
                  autoCorrect={false}
                />

                {searchQuery.length > 0 && (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Clear search"
                    onPress={() =>
                      setSearchQuery("")
                    }
                    style={styles.clearSearch}
                  >
                    <Text style={styles.clearText}>
                      ✕
                    </Text>
                  </Pressable>
                )}
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  setShowFilters(true)
                }
                style={styles.filterButton}
              >
                <Text style={styles.filterText}>
                  Filters
                  {activeFilterCount > 0
                    ? ` (${activeFilterCount})`
                    : ""}
                </Text>
              </Pressable>
            </View>

            <Text style={styles.label}>
              Who's travelling?
            </Text>

            <TravelTypeSelector
              value={travelType}
              onChange={setTravelType}
            />

            <View style={styles.resultRow}>
              <Text style={styles.count}>
                {displayedPackages.length}{" "}
                {displayedPackages.length === 1
                  ? "package"
                  : "packages"}{" "}
                found
              </Text>

              {(activeFilterCount > 0 ||
                searchQuery.length > 0) && (
                <Pressable
                  onPress={clearFilters}
                  accessibilityRole="button"
                >
                  <Text style={styles.clearFilters}>
                    Clear all
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        }

        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              No trips found
            </Text>

            <Text style={styles.emptyDescription}>
              Try another destination or change
              your filters.
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={clearFilters}
              style={styles.detailsButton}
            >
              <Text
                style={styles.detailsButtonText}
              >
                Reset Search & Filters
              </Text>
            </Pressable>
          </View>
        }
      />

      {showFilters && (
        <PackageFiltersModal
          initialFilters={filters}
          onClose={() =>
            setShowFilters(false)
          }
          onApply={(newFilters) => {
            setFilters(newFilters);
            setShowFilters(false);
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },

  header: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },

  logo: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.primary,
  },

  subtitle: {
    fontSize: 14,
    color: colors.muted,
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    marginTop: spacing.md,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginVertical: spacing.sm,
  },

  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: colors.text,
  },

  clearSearch: {
    padding: spacing.sm,
  },

  clearText: {
    color: colors.muted,
    fontSize: 16,
  },

  filterButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: radius.md,
  },

  filterText: {
    color: colors.surface,
    fontWeight: "600",
    fontSize: 13,
  },

  label: {
    fontSize: 15,
    color: colors.text,
    fontWeight: "600",
    marginTop: spacing.sm,
  },

  resultRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.md,
  },

  count: {
    fontSize: 13,
    color: colors.muted,
  },

  clearFilters: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },

  separator: {
    height: spacing.md,
  },

  detailsButton: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    marginTop: spacing.sm,
  },

  detailsButtonText: {
    color: colors.surface,
    textAlign: "center",
    fontWeight: "700",
    fontSize: 14,
  },

  emptyContainer: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.md,
    alignItems: "center",
    gap: spacing.sm,
  },

  emptyTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: colors.primary,
  },

  emptyDescription: {
    fontSize: 14,
    color: colors.muted,
    textAlign: "center",
    lineHeight: 22,
  },
  quickActions: {
  flexDirection: "row",
  gap: spacing.sm,
  marginVertical: spacing.sm,
},

quickButton: {
  flex: 1,
  padding: 14,
  alignItems: "center",
  backgroundColor: colors.primary,
  borderRadius: radius.md,
},

quickButtonText: {
  color: colors.surface,
  fontWeight: "700",
  fontSize: 13,
},

disabledButton: {
  opacity: 0.45,
},
});