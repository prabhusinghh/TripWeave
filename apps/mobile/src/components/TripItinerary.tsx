import { useState } from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import type {
  ItineraryDay,
} from "../types/travel";

import {
  colors,
  spacing,
  radius,
} from "../theme";

interface Props {
  itinerary: ItineraryDay[];
}

export default function TripItinerary({
  itinerary,
}: Props) {
  const [expandedDay, setExpandedDay] =
    useState<number | null>(1);

  return (
    <View style={styles.container}>
      {itinerary.map((day) => {
        const expanded =
          expandedDay === day.day;

        return (
          <View
            key={day.day}
            style={styles.dayCard}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded }}
              onPress={() =>
                setExpandedDay(
                  expanded ? null : day.day
                )
              }
              style={styles.dayHeader}
            >
              <View style={styles.dayNumber}>
                <Text style={styles.dayNumberText}>
                  {day.day}
                </Text>
              </View>

              <View style={styles.dayInfo}>
                <Text style={styles.dayLabel}>
                  DAY {day.day}
                </Text>

                <Text style={styles.dayTitle}>
                  {day.title}
                </Text>
              </View>

              <Text style={styles.expandIcon}>
                {expanded ? "−" : "+"}
              </Text>
            </Pressable>

            {expanded && (
              <View style={styles.activities}>
                {day.activities.map(
                  (activity, index) => (
                    <View
                      key={`${day.day}-${index}`}
                      style={styles.activity}
                    >
                      <View style={styles.dot} />

                      <View style={styles.activityInfo}>
                        <Text style={styles.time}>
                          {activity.time}
                        </Text>

                        <Text style={styles.activityTitle}>
                          {activity.title}
                        </Text>

                        <Text style={styles.description}>
                          {activity.description}
                        </Text>
                      </View>
                    </View>
                  )
                )}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },

  dayCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },

  dayHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.md,
    gap: spacing.sm,
  },

  dayNumber: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  dayNumberText: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: "700",
  },

  dayInfo: {
    flex: 1,
  },

  dayLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "600",
  },

  dayTitle: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 3,
  },

  expandIcon: {
    color: colors.primary,
    fontSize: 24,
  },

  activities: {
    padding: spacing.md,
    paddingTop: 0,
  },

  activity: {
    flexDirection: "row",
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
    marginTop: 5,
  },

  activityInfo: {
    flex: 1,
  },

  time: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.muted,
  },

  activityTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
    marginVertical: 5,
  },

  description: {
    fontSize: 13,
    color: colors.muted,
    lineHeight: 20,
  },
});