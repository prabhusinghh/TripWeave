import { useState } from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import type {
  PackageDetails,
} from "../types/travel";

import {
  colors,
  spacing,
  radius,
} from "../theme";

import TripItinerary from "./TripItinerary";

type Tab = "Itinerary" | "Stay & Food" | "Transport";

const tabs: Tab[] = [
  "Itinerary",
  "Stay & Food",
  "Transport",
];

interface Props {
  details: PackageDetails;
}

interface InfoRowProps {
  label: string;
  value: string;
}

function InfoRow({
  label,
  value,
}: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>
    </View>
  );
}

export default function PackageInformation({
  details,
}: Props) {
  const [activeTab, setActiveTab] =
    useState<Tab>("Itinerary");

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {tabs.map((tab) => (
          <Pressable
            key={tab}
            accessibilityRole="button"
            accessibilityState={{
              selected: activeTab === tab,
            }}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab,
              activeTab === tab &&
                styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab &&
                  styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>

      {activeTab === "Itinerary" && (
        <TripItinerary
          itinerary={details.itinerary}
        />
      )}

      {activeTab === "Stay & Food" && (
        <>
          <View style={styles.section}>
            <Text style={styles.heading}>
              Accommodation
            </Text>

            <InfoRow
              label="Property"
              value={details.accommodation.name}
            />

            <InfoRow
              label="Category"
              value={details.accommodation.category}
            />

            <InfoRow
              label="Room Type"
              value={details.accommodation.roomType}
            />

            <InfoRow
              label="Nights"
              value={String(
                details.accommodation.nights
              )}
            />

            <Text style={styles.subheading}>
              Amenities
            </Text>

            {details.accommodation.amenities.map(
              (amenity) => (
                <Text
                  key={amenity}
                  style={styles.listItem}
                >
                  ✓ {amenity}
                </Text>
              )
            )}
          </View>

          <View style={styles.section}>
            <Text style={styles.heading}>
              Meals Included
            </Text>

            <InfoRow
              label="Breakfast"
              value={`${details.meals.breakfast} meals`}
            />

            <InfoRow
              label="Lunch"
              value={`${details.meals.lunch} meals`}
            />

            <InfoRow
              label="Dinner"
              value={`${details.meals.dinner} meals`}
            />

            <Text style={styles.subheading}>
              Dietary Options
            </Text>

            {details.meals.dietaryOptions.map(
              (option) => (
                <Text
                  key={option}
                  style={styles.listItem}
                >
                  • {option}
                </Text>
              )
            )}
          </View>
        </>
      )}

      {activeTab === "Transport" && (
        <View style={styles.section}>
          <Text style={styles.heading}>
            Transportation
          </Text>

          <InfoRow
            label="Travel Mode"
            value={details.transport.type}
          />

          <InfoRow
            label="Pickup Location"
            value={details.transport.pickup}
          />

          <InfoRow
            label="Drop Location"
            value={details.transport.drop}
          />

          <InfoRow
            label="Local Transport"
            value={details.transport.localTransport}
          />
        </View>
      )}

      <View style={styles.exclusions}>
        <Text style={styles.heading}>
          What's Not Included
        </Text>

        {details.exclusions.map((exclusion) => (
          <Text
            key={exclusion}
            style={styles.exclusionItem}
          >
            ✕ {exclusion}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
    marginTop: spacing.md,
  },

  tabs: {
    flexDirection: "row",
    gap: spacing.xs,
    backgroundColor: colors.soft,
    padding: spacing.xs,
    borderRadius: radius.md,
  },

  tab: {
    flex: 1,
    paddingVertical: 13,
    alignItems: "center",
    borderRadius: radius.sm,
  },

  activeTab: {
    backgroundColor: colors.primary,
  },

  tabText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
  },

  activeTabText: {
    color: colors.surface,
  },

  section: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
  },

  heading: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 18,
    marginBottom: spacing.sm,
  },

  infoRow: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  label: {
    fontSize: 12,
    color: colors.muted,
  },

  value: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    marginTop: 4,
  },

  subheading: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.primary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },

  listItem: {
    color: colors.text,
    marginBottom: spacing.sm,
    fontSize: 14,
  },

  exclusions: {
    padding: spacing.md,
    backgroundColor: "#FFF1EE",
    borderRadius: radius.md,
  },

  exclusionItem: {
    color: "#9B3930",
    fontSize: 14,
    marginVertical: 5,
  },
});