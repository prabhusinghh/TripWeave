import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import {
  useTripSelection,
} from "../context/TripSelectionContext";

import {
  colors,
  spacing,
  radius,
} from "../theme";

interface Props {
  packageId: string;
}

export default function PackageActions({
  packageId,
}: Props) {
  const {
    wishlistIds,
    comparisonIds,
    toggleWishlist,
    toggleComparison,
  } = useTripSelection();

  const isSaved =
    wishlistIds.includes(packageId);

  const isCompared =
    comparisonIds.includes(packageId);

  const comparisonLimitReached =
    comparisonIds.length >= 3 &&
    !isCompared;

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{
          selected: isSaved,
        }}
        onPress={() =>
          toggleWishlist(packageId)
        }
        style={[
          styles.button,
          isSaved && styles.selectedButton,
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            isSaved && styles.selectedText,
          ]}
        >
          {isSaved ? "♥ Saved" : "♡ Save"}
        </Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{
          selected: isCompared,
          disabled: comparisonLimitReached,
        }}
        disabled={comparisonLimitReached}
        onPress={() =>
          toggleComparison(packageId)
        }
        style={[
          styles.button,
          isCompared && styles.selectedButton,
          comparisonLimitReached &&
            styles.disabledButton,
        ]}
      >
        <Text
          style={[
            styles.buttonText,
            isCompared && styles.selectedText,
          ]}
        >
          {isCompared
            ? "✓ Selected"
            : comparisonLimitReached
              ? "Limit reached"
              : "+ Compare"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.sm,
  },

  button: {
    flex: 1,
    backgroundColor: colors.soft,
    paddingVertical: 13,
    borderRadius: radius.md,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },

  selectedButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  buttonText: {
    color: colors.primary,
    fontWeight: "600",
    fontSize: 14,
  },

  selectedText: {
    color: colors.surface,
  },

  disabledButton: {
    opacity: 0.45,
  },
});