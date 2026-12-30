import {
  View,
  Text,
  FlatList,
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

import PackageCard from "../components/PackageCard";

import PackageActions from "../components/PackageActions";

import {
  colors,
  spacing,
  radius,
} from "../theme";

type Props = NativeStackScreenProps<
  ExploreStackParamList,
  "Wishlist"
>;

export default function WishlistScreen({
  navigation,
}: Props) {
  const {
    wishlistIds,
    comparisonIds,
    travelType,
  } = useTripSelection();
const { packages } = useCatalog();
  const savedPackages = packages.filter(
    (trip) => wishlistIds.includes(trip.id)
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={savedPackages}

        keyExtractor={(item) => item.id}

        extraData={travelType}

        contentContainerStyle={styles.content}

        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}

        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.heading}>
              Your Saved Packages
            </Text>

            <Text style={styles.subtitle}>
              {savedPackages.length} saved trips
            </Text>

            {comparisonIds.length >= 2 && (
              <Pressable
                accessibilityRole="button"
                style={styles.compareButton}
                onPress={() =>
                  navigation.navigate("Compare")
                }
              >
                <Text style={styles.compareText}>
                  Compare Selected (
                  {comparisonIds.length})
                </Text>
              </Pressable>
            )}
          </View>
        }

        renderItem={({ item }) => (
          <View>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                navigation.push(
                  "PackageDetails",
                  {
                    packageId: item.id,
                    travelType,
                  }
                )
              }
            >
              <PackageCard
                trip={item}
                travelType={travelType}
              />
            </Pressable>

            <PackageActions
              packageId={item.id}
            />
          </View>
        )}

        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.heart}>
              ♡
            </Text>

            <Text style={styles.emptyTitle}>
              No saved packages
            </Text>

            <Text style={styles.subtitle}>
              Save your favourite travel
              packages to find them here.
            </Text>

            <Pressable
              accessibilityRole="button"
              style={styles.compareButton}
              onPress={() =>
                navigation.navigate("Home")
              }
            >
              <Text style={styles.compareText}>
                Explore Packages
              </Text>
            </Pressable>
          </View>
        }
      />
    </View>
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

  header: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },

  heading: {
    color: colors.primary,
    fontSize: 25,
    fontWeight: "800",
  },

  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 22,
  },

  separator: {
    height: spacing.lg,
  },

  empty: {
    alignItems: "center",
    padding: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    gap: spacing.md,
  },

  heart: {
    color: colors.primary,
    fontSize: 60,
  },

  emptyTitle: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: "700",
  },

  compareButton: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
  },

  compareText: {
    color: colors.surface,
    fontWeight: "700",
  },
});