import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "../theme";
import { TravelType, travelTypes, travellerCounts } from "../types/travel";

interface Props {
  value: TravelType;
  onChange: (value: TravelType) => void;
}

export default function TravelTypeSelector({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {travelTypes.map((option) => {
        const selected = value === option;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={option + ", " + travellerCounts[option] + " travellers"}
            onPress={() => onChange(option)}
            style={[styles.option, selected && styles.selected]}
          >
            <Text style={[styles.label, selected && styles.selectedLabel]}>
              {option}
            </Text>
            <Text style={[styles.count, selected && styles.selectedLabel]}>
              {travellerCounts[option]} {option === "Solo" ? "guest" : "guests"}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: spacing.sm },
  option: { flex: 1, alignItems: "center", backgroundColor: colors.soft,
    borderRadius: radius.md, paddingVertical: spacing.md, paddingHorizontal: spacing.xs },
  selected: { backgroundColor: colors.primary },
  label: { color: colors.primary, fontSize: 15, fontWeight: "700" },
  count: { color: colors.muted, fontSize: 12, marginTop: spacing.xs },
  selectedLabel: { color: colors.surface },
});
