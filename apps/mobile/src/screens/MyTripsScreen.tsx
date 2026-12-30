import { View, Text, StyleSheet } from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import { colors } from "../theme";

export default function MyTripsScreen() {
  return (
    <SafeAreaView
      edges={["top"]}
      style={styles.container}
    >
      <Text style={styles.heading}>
        My Trips
      </Text>

      <View style={styles.empty}>
        <Text style={styles.title}>
          No trips yet
        </Text>

        <Text style={styles.description}>
          Your booked and planned trips will
          appear here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    backgroundColor: colors.background,
  },

  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.primary,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.primary,
  },

  description: {
    textAlign: "center",
    color: colors.muted,
    marginTop: 10,
    fontSize: 15,
  },
});