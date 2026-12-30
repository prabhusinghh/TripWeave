import {
  ScrollView,
  View,
  Text,
  StyleSheet,
} from "react-native";

import type {
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

import type {
  ExploreStackParamList,
} from "../navigation/types";

import {
  useCatalog,
} from "../context/CatalogContext";

import { colors } from "../theme";

type Props = NativeStackScreenProps<
  ExploreStackParamList,
  "PlannerProfile"
>;

export default function PlannerProfileScreen({
  route,
}: Props) {
  const { plannerName } = route.params;
  const { packages } = useCatalog();
  const plannerPackages = packages.filter(
    (trip) => trip.planner === plannerName
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.initial}>
            {plannerName.charAt(0)}
          </Text>
        </View>

        <Text style={styles.name}>
          {plannerName}
        </Text>

        <Text style={styles.subtitle}>
          Travel planner
        </Text>
      </View>

      <Text style={styles.heading}>
        Available Packages
      </Text>

      {plannerPackages.map((trip) => (
        <View
          key={trip.id}
          style={styles.card}
        >
          <Text style={styles.packageTitle}>
            {trip.title}
          </Text>

          <Text style={styles.subtitle}>
            {trip.origin} → {trip.destination}
          </Text>

          <Text style={styles.subtitle}>
            {trip.days} days · {trip.nights} nights
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: 20,
  },

  profile: {
    backgroundColor: colors.surface,
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  initial: {
    color: colors.surface,
    fontSize: 36,
    fontWeight: "bold",
  },

  name: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.primary,
    marginTop: 15,
  },

  subtitle: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 5,
  },

  heading: {
    fontSize: 21,
    fontWeight: "700",
    color: colors.primary,
    marginVertical: 20,
  },

  card: {
    padding: 18,
    borderRadius: 15,
    backgroundColor: colors.surface,
    marginBottom: 12,
  },

  packageTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
});