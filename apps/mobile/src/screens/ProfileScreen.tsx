import { View, Text, StyleSheet } from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import { colors } from "../theme";

export default function ProfileScreen() {
  return (
    <SafeAreaView
      edges={["top"]}
      style={styles.container}
    >
      <Text style={styles.heading}>
        Profile
      </Text>

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.initial}>G</Text>
        </View>

        <Text style={styles.name}>
          Guest Traveller
        </Text>

        <Text style={styles.subtitle}>
          Account and authentication will be
          available in upcoming sessions.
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

  card: {
    backgroundColor: colors.surface,
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 25,
  },

  avatar: {
    height: 80,
    width: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  initial: {
    color: colors.surface,
    fontSize: 36,
    fontWeight: "bold",
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.primary,
    marginTop: 18,
  },

  subtitle: {
    color: colors.muted,
    textAlign: "center",
    marginTop: 8,
  },
});