import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "../theme";
import { TravelPackage, TravelType, travellerCounts } from "../types/travel";
import { formatMoney } from "../utils/formatMoney";
import {
  calculatePricing,
  formatQuote,
} from "../utils/calculatePricing";

interface Props {
  trip: TravelPackage;
  travelType: TravelType;
  onPress?: () => void;
}

export default function PackageCard({ trip, travelType, onPress }: Props) {
const price = calculatePricing(
  trip,
  travelType
);

const guests = price.guests;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${trip.title}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        <Text style={styles.region}>{trip.region}</Text>
        <Text style={styles.title}>{trip.title}</Text>
        <Text style={styles.route}>{trip.origin} → {trip.destination}</Text>
        <Text style={styles.route}>{trip.days} days · {trip.nights} nights</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.planner}>By {trip.planner}</Text>
        <View style={styles.inclusions}>
          {trip.inclusions.map((item) => (
            <Text key={item} style={styles.pill}>{item}</Text>
          ))}
        </View>
        <View style={styles.priceRow}>
  <View style={{ flex: 1 }}>
    <Text style={styles.caption}>
      Mandatory total · {guests} traveller(s)
    </Text>

    <Text style={styles.total}>
      {formatQuote(price.mandatoryTotal)}
    </Text>

    <Text style={styles.caption}>
      {formatQuote(price.perPerson)} per person
    </Text>

    <Text style={styles.caption}>
      Base package:{" "}
      {formatMoney(price.basePrice)}
    </Text>
  </View>
</View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, overflow: "hidden", backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border },
  pressed: { opacity: 0.92 },
  header: { backgroundColor: colors.primary, padding: spacing.lg, gap: spacing.xs },
  region: { color: colors.accent, fontWeight: "700", fontSize: 12 },
  title: { color: colors.surface, fontWeight: "800", fontSize: 24 },
  route: { color: colors.soft, fontSize: 14 },
  body: { padding: spacing.md, gap: spacing.md },
  planner: { fontWeight: "600", color: colors.text, fontSize: 14 },
  inclusions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  pill: { backgroundColor: colors.soft, color: colors.primary,
    paddingHorizontal: spacing.sm, paddingVertical: 6, borderRadius: radius.sm, fontSize: 12 },
  priceRow: { borderTopColor: colors.border, borderTopWidth: 1, paddingTop: spacing.md },
  caption: { color: colors.muted, fontSize: 13 },
  total: { color: colors.primary, fontSize: 28, fontWeight: "800", marginVertical: spacing.xs },
});
