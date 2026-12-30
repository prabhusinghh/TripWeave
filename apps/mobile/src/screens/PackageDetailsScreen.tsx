import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
} from "react-native";

import type {
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import type {
  ExploreStackParamList,
} from "../navigation/types";

import { packages } from "../data/packages";

import {
  travellerCounts,
} from "../types/travel";

import {
  formatMoney,
} from "../utils/formatMoney";

import { colors, spacing } from "../theme";
import { packageDetails } from "../data/packageDetails";

import PackageInformation from "../components/PackageInformation";

type Props = NativeStackScreenProps<
  ExploreStackParamList,
  "PackageDetails"
>;

export default function PackageDetailsScreen({
  route,
  navigation,
}: Props) {
  const { packageId, travelType } = route.params;

  const trip = packages.find(
    (item) => item.id === packageId
  );
  const details = packageDetails[packageId];

  if (!trip) {
    return (
      <View style={styles.container}>
        <Text>Package not found.</Text>
      </View>
    );
  }

  const total = trip.totalsInPaise[travelType];
  const guests = travellerCounts[travelType];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.hero}>
        <Text style={styles.region}>
          {trip.region}
        </Text>

        <Text style={styles.title}>
          {trip.title}
        </Text>

        <Text style={styles.route}>
          {trip.origin} → {trip.destination}
        </Text>

        <Text style={styles.route}>
          {trip.days} Days · {trip.nights} Nights
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>
          Travel Planner
        </Text>

        <Text style={styles.planner}>
          {trip.planner}
        </Text>

        <Pressable
  accessibilityRole="button"
  onPress={() => {
    console.log("Opening planner:", trip.planner);

    navigation.push("PlannerProfile", {
      plannerName: trip.planner,
    });
  }}
  style={{
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
  }}
>
  <Text
    style={{
      color: colors.surface,
      fontWeight: "700",
      textAlign: "center",
    }}
  >
    View Planner Profile →
  </Text>
</Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>
          What's Included
        </Text>

        {trip.inclusions.map((facility) => (
          <Text
            key={facility}
            style={styles.facility}
          >
            ✓ {facility}
          </Text>
        ))}
      </View>

      {details ? (
  <PackageInformation details={details} />
) : (
  <View style={styles.section}>
    <Text style={styles.heading}>
      Trip Information
    </Text>

    <Text style={styles.description}>
      Detailed itinerary and facilities
      have not been provided by the planner.
    </Text>
  </View>
)}

      <View style={styles.priceCard}>
        <Text style={styles.heading}>
          Package Price
        </Text>

        <Text style={styles.description}>
          {travelType} · {guests} traveller(s)
        </Text>

        <Text style={styles.price}>
          {formatMoney(total)}
        </Text>

        <Text style={styles.description}>
          {formatMoney(
            Math.round(total / guests)
          )} per person
        </Text>
      </View>

      <Text style={styles.notice}>
        Sample package. Booking is coming soon.
      </Text>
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
  },

  hero: {
    backgroundColor: colors.primary,
    padding: 25,
    borderRadius: 20,
  },

  region: {
    color: colors.accent,
    fontWeight: "700",
    fontSize: 13,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.surface,
    marginVertical: 10,
  },

  route: {
    color: colors.soft,
    fontSize: 15,
    marginBottom: 5,
  },

  section: {
    backgroundColor: colors.surface,
    padding: 18,
    borderRadius: 15,
    marginTop: 16,
  },

  heading: {
    fontSize: 19,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 12,
  },

  planner: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.text,
  },

  link: {
    color: colors.primary,
    fontWeight: "700",
    marginTop: 12,
  },

  facility: {
    fontSize: 15,
    color: colors.text,
    marginBottom: 10,
  },

  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },

  priceCard: {
    backgroundColor: colors.accent,
    padding: 20,
    borderRadius: 18,
    marginTop: 18,
  },

  price: {
    fontSize: 35,
    fontWeight: "800",
    color: colors.primary,
    marginVertical: 10,
  },

  notice: {
    textAlign: "center",
    color: colors.muted,
    marginTop: 18,
  },
});