import { useState } from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import {
  calculatePricing,
  formatQuote,
} from "../utils/calculatePricing";

import {
  formatMoney,
} from "../utils/formatMoney";

import {
  colors,
  spacing,
  radius,
} from "../theme";

interface Props {
  trip: TravelPackage;
  travelType: TravelType;
}

export default function PriceBreakdown({
  trip,
  travelType,
}: Props) {
  const [selectedExtras, setSelectedExtras] =
    useState<string[]>([]);

  const price = calculatePricing(
    trip,
    travelType
  );

  function toggleExtra(id: string) {
    setSelectedExtras((previous) => {
      if (previous.includes(id)) {
        return previous.filter(
          (item) => item !== id
        );
      }

      return [...previous, id];
    });
  }

  const optionalTotal = price.optionalCharges
    .filter((charge) =>
      selectedExtras.includes(charge.id)
    )
    .reduce(
      (sum, charge) => sum + charge.total,
      0
    );

  const estimatedTotal =
    price.mandatoryTotal === null
      ? null
      : price.mandatoryTotal + optionalTotal;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Price Breakdown
      </Text>

      <Text style={styles.subtitle}>
        {travelType} · {price.guests} traveller(s)
      </Text>

      <View style={styles.row}>
        <Text style={styles.label}>
          Base Package
        </Text>

        <Text style={styles.amount}>
          {formatMoney(price.basePrice)}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Mandatory Charges
      </Text>

      {price.mandatoryCharges.map((charge) => (
        <View
          key={charge.id}
          style={styles.row}
        >
          <View style={styles.description}>
            <Text style={styles.label}>
              {charge.label}
            </Text>

            <Text style={styles.subtitle}>
              {formatMoney(charge.unitPrice)}
              {" × "}
              {charge.quantity}
            </Text>
          </View>

          <Text style={styles.amount}>
            {formatMoney(charge.total)}
          </Text>
        </View>
      ))}

      {price.mandatoryTotal === null && (
        <Text style={styles.subtitle}>
          Some mandatory charges have not been
          confirmed. Request a complete quote.
        </Text>
      )}

      <View style={styles.totalCard}>
        <Text style={styles.sectionTitle}>
          Mandatory Total
        </Text>

        <Text style={styles.total}>
          {formatQuote(price.mandatoryTotal)}
        </Text>

        <Text style={styles.subtitle}>
          {formatQuote(price.perPerson)}
          {" per person"}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Optional Expenses
      </Text>

      {price.optionalCharges.length === 0 && (
        <Text style={styles.subtitle}>
          No optional expenses listed.
        </Text>
      )}

      {price.optionalCharges.map((charge) => {
        const selected =
          selectedExtras.includes(charge.id);

        return (
          <Pressable
            key={charge.id}
            accessibilityRole="checkbox"
            accessibilityState={{
              checked: selected,
            }}
            onPress={() =>
              toggleExtra(charge.id)
            }
            style={[
              styles.extra,
              selected && styles.selectedExtra,
            ]}
          >
            <View style={styles.checkBox}>
              <Text style={styles.checkText}>
                {selected ? "✓" : ""}
              </Text>
            </View>

            <View style={styles.description}>
              <Text style={styles.label}>
                {charge.label}
              </Text>

              <Text style={styles.subtitle}>
                {formatMoney(charge.unitPrice)}
                {" × "}
                {charge.quantity}
              </Text>
            </View>

            <Text style={styles.amount}>
              {formatMoney(charge.total)}
            </Text>
          </Pressable>
        );
      })}

      <View style={styles.row}>
        <Text style={styles.label}>
          Selected optional expenses
        </Text>

        <Text style={styles.amount}>
          {formatMoney(optionalTotal)}
        </Text>
      </View>

      <View style={styles.finalCard}>
        <Text style={styles.finalLabel}>
          Total Estimated Trip Cost
        </Text>

        <Text style={styles.finalPrice}>
          {formatQuote(estimatedTotal)}
        </Text>

        <Text style={styles.finalNote}>
          Includes selected optional expenses.
        </Text>
      </View>

      <Text style={styles.subtitle}>
        Optional charges are estimates.
        Confirm actual prices with the planner.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.lg,
    marginTop: spacing.md,
    gap: spacing.md,
  },

  heading: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.primary,
  },

  subtitle: {
    fontSize: 12,
    color: colors.muted,
    lineHeight: 19,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.sm,
  },

  label: {
    color: colors.text,
    fontSize: 14,
    flexShrink: 1,
  },

  description: {
    flex: 1,
    gap: spacing.xs,
  },

  amount: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.primary,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.primary,
  },

  totalCard: {
    backgroundColor: colors.soft,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },

  total: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.primary,
  },

  extra: {
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    borderRadius: radius.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  selectedExtra: {
    borderColor: colors.primary,
    backgroundColor: colors.soft,
  },

  checkBox: {
    width: 22,
    height: 22,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },

  checkText: {
    color: colors.primary,
    fontWeight: "bold",
  },

  finalCard: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },

  finalLabel: {
    color: colors.surface,
    fontSize: 15,
  },

  finalPrice: {
    color: colors.surface,
    fontSize: 30,
    fontWeight: "800",
  },

  finalNote: {
    color: colors.soft,
    fontSize: 12,
  },
});