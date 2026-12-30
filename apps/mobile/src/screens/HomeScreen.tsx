import { useState } from "react";

import {
  FlatList,
  StyleSheet,
  Text,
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

import { packages } from "../data/packages";

import { colors, spacing } from "../theme";

import type { TravelType } from "../types/travel";

import type {
  ExploreStackParamList,
} from "../navigation/types";

type Props = NativeStackScreenProps<
  ExploreStackParamList,
  "Home"
>;

export default function HomeScreen({
  navigation,
}: Props) {
  const [travelType, setTravelType] =
    useState<TravelType>("Solo");

  return (
    <SafeAreaView
      edges={["top"]}
      style={styles.container}
    >
      <FlatList
        data={packages}
        keyExtractor={(item) => item.id}
        extraData={travelType}

        renderItem={({ item }) => (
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

            <Text style={styles.label}>
              Who's travelling?
            </Text>

            <TravelTypeSelector
              value={travelType}
              onChange={setTravelType}
            />

            <Text style={styles.count}>
              {packages.length} available packages
            </Text>
          </View>
        }
      />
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

  label: {
    fontSize: 15,
    color: colors.text,
    fontWeight: "600",
    marginTop: spacing.sm,
  },

  count: {
    fontSize: 13,
    color: colors.muted,
    marginTop: spacing.sm,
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
});