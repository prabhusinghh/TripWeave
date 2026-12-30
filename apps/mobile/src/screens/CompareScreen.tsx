import { useMemo } from "react";

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";

import type {
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import type {
  ExploreStackParamList,
} from "../navigation/types";

import {
  useTripSelection,
} from "../context/TripSelectionContext";

import {
  useCatalog,
} from "../context/CatalogContext";

import {
  comparePackages,
} from "../utils/comparePackages";

import {
  formatQuote,
} from "../utils/calculatePricing";

import TravelTypeSelector from "../components/TravelTypeSelector";

import {
  colors,
  spacing,
  radius,
} from "../theme";


type Props = NativeStackScreenProps<
  ExploreStackParamList,
  "Compare"
>;

interface ComparisonRow {
  label: string;
  values: string[];
}

export default function CompareScreen({
  navigation,
}: Props) {
  const {
    comparisonIds,
    travelType,
    setTravelType,
    toggleComparison,
    clearComparison,
  } = useTripSelection();
const { packages } = useCatalog();
  const selectedPackages = useMemo(
  () =>
    packages.filter((trip) =>
      comparisonIds.includes(trip.id)
    ),
  [packages, comparisonIds]
);

  const comparison = useMemo(
    () =>
      comparePackages(
        selectedPackages,
        travelType
      ),
    [selectedPackages, travelType]
  );

  if (selectedPackages.length < 2) {
    return (
      <View style={styles.empty}>
        <Text style={styles.heading}>
          Select at least two packages
        </Text>

        <Text style={styles.subtitle}>
          Choose up to three travel packages
          to compare their prices and facilities.
        </Text>

        <Pressable
          accessibilityRole="button"
          style={styles.primaryButton}
          onPress={() =>
            navigation.navigate("Home")
          }
        >
          <Text style={styles.primaryText}>
            Find Packages
          </Text>
        </Pressable>
      </View>
    );
  }

  const bestPricePackages =
    selectedPackages.filter((trip) =>
      comparison.cheapestPackageIds.includes(
        trip.id
      )
    );

  const differentDestinations =
    new Set(
      selectedPackages.map(
        (trip) =>
          `${trip.origin}-${trip.destination}`
      )
    ).size > 1;

  const differentDurations =
    new Set(
      selectedPackages.map((trip) => trip.days)
    ).size > 1;

  const rows: ComparisonRow[] = [
  {
    label: "Destination",

    values: selectedPackages.map(
      (trip) => trip.destination
    ),
  },

  {
    label: "Planner",

    values: selectedPackages.map(
      (trip) => trip.planner
    ),
  },

  {
    label: "Duration",

    values: selectedPackages.map(
      (trip) =>
        `${trip.days}D / ${trip.nights}N`
    ),
  },

  {
    label: "Base Price",

    values: comparison.calculated.map(
      (trip) => formatQuote(trip.basePrice)
    ),
  },

  {
    label: "Mandatory Fees",

    values: comparison.calculated.map(
      (trip) =>
        formatQuote(trip.mandatoryFees)
    ),
  },

  {
    label: "Total Price",

    values: comparison.calculated.map(
      (trip) =>
        formatQuote(trip.totalPrice)
    ),
  },

  {
    label: "Per Person",

    values: comparison.calculated.map(
      (trip) =>
        formatQuote(trip.pricePerPerson)
    ),
  },

  {
    label: "Per Day",

    values: comparison.calculated.map(
      (trip) =>
        formatQuote(trip.pricePerDay)
    ),
  },

  {
    label: "Per Person / Day",

    values: comparison.calculated.map(
      (trip) =>
        formatQuote(
          trip.pricePerPersonPerDay
        )
    ),
  },

  ...comparison.allFacilities.map(
    (facility) => ({
      label: facility,

      values: selectedPackages.map(
        (trip) => {
          const included =
            trip.inclusions.some(
              (item) =>
                item.trim().toLowerCase() ===
                facility
            );

          return included
            ? "✓ Included"
            : "Not listed";
        }
      ),
    })
  ),
];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>
        Compare Packages
      </Text>

      <Text style={styles.subtitle}>
        {selectedPackages.length} packages selected
      </Text>

      <TravelTypeSelector
        value={travelType}
        onChange={setTravelType}
      />

      <View style={styles.recommendation}>
        <Text style={styles.recommendationTitle}>
  Lowest Known Total Price
</Text>

        <Text style={styles.recommendationName}>
  {bestPricePackages.length > 0
    ? bestPricePackages
        .map((trip) => trip.title)
        .join(" and ")
    : "Complete quote required"}
</Text>

        {bestPricePackages.length > 1 && (
          <Text style={styles.subtitle}>
            These packages have the same total price.
          </Text>
        )}

        <Text style={styles.subtitle}>
          Calculated for your selected travel type.
        </Text>
      </View>

      {(differentDestinations ||
        differentDurations) && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            These packages have different routes
            or durations. A lower total price
            does not necessarily mean better
            overall value.
          </Text>
        </View>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator
      >
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={styles.labelCell}>
              <Text style={styles.labelText}>
                Comparison
              </Text>
            </View>

            {selectedPackages.map((trip) => (
              <View
                key={trip.id}
                style={styles.headerCell}
              >
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    toggleComparison(trip.id)
                  }
                >
                  <Text style={styles.remove}>
                    Remove ✕
                  </Text>
                </Pressable>

                <Text style={styles.packageName}>
                  {trip.title}
                </Text>

                {comparison.cheapestPackageIds
                  .includes(trip.id) && (
                  <Text style={styles.lowestBadge}>
                    Lowest total
                  </Text>
                )}
              </View>
            ))}
          </View>

          {rows.map((row, index) => (
            <View
              key={`${row.label}-${index}`}
              style={[
                styles.tableRow,
                index % 2 === 0 &&
                  styles.alternateRow,
              ]}
            >
              <View style={styles.labelCell}>
                <Text style={styles.labelText}>
                  {row.label}
                </Text>
              </View>

              {row.values.map((value, i) => (
                <View
                  key={selectedPackages[i].id}
                  style={styles.valueCell}
                >
                  <Text style={styles.valueText}>
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>

      <Text style={styles.subtitle}>
        Prices are sample estimates. Additional
        charges and availability must be confirmed
        before booking.
      </Text>

      <Pressable
        accessibilityRole="button"
        style={styles.primaryButton}
        onPress={() =>
          navigation.navigate("Home")
        }
      >
        <Text style={styles.primaryText}>
          Continue Exploring
        </Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        style={styles.clearButton}
        onPress={clearComparison}
      >
        <Text style={styles.clearText}>
          Clear Comparison
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },

  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.primary,
  },

  subtitle: {
    fontSize: 13,
    color: colors.muted,
    lineHeight: 21,
  },

  recommendation: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.soft,
    gap: spacing.sm,
  },

  recommendationTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },

  recommendationName: {
    fontSize: 21,
    fontWeight: "800",
    color: colors.primary,
  },

  notice: {
    padding: spacing.md,
    backgroundColor: "#FFF0DC",
    borderRadius: radius.md,
  },

  noticeText: {
    fontSize: 13,
    color: "#785323",
    lineHeight: 20,
  },

  table: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: "hidden",
    backgroundColor: colors.surface,
  },

  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  alternateRow: {
    backgroundColor: colors.background,
  },

  labelCell: {
    width: 112,
    padding: 12,
    justifyContent: "center",
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },

  labelText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "capitalize",
  },

  headerCell: {
    width: 140,
    backgroundColor: colors.primary,
    padding: 12,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    gap: spacing.sm,
  },

  packageName: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: "700",
  },

  lowestBadge: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "700",
  },

  remove: {
    color: colors.surface,
    fontSize: 11,
  },

  valueCell: {
    width: 140,
    padding: 12,
    justifyContent: "center",
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },

  valueText: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 20,
  },

  primaryButton: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
  },

  primaryText: {
    color: colors.surface,
    fontWeight: "700",
  },

  clearButton: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.soft,
    alignItems: "center",
  },

  clearText: {
    color: colors.primary,
    fontWeight: "700",
  },

  empty: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.background,
    justifyContent: "center",
    gap: spacing.md,
  },
});