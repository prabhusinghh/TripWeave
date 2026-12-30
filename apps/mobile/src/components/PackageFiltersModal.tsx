import { useState } from "react";

import {
  Modal,
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import type {
  PackageFilters,
} from "../types/filters";

import {
  defaultFilters,
} from "../types/filters";

import {
  colors,
  spacing,
  radius,
} from "../theme";

interface Props {
  initialFilters: PackageFilters;
  onApply: (filters: PackageFilters) => void;
  onClose: () => void;
}

interface Choice<T> {
  label: string;
  value: T;
}

interface ChoiceGroupProps<T> {
  title: string;
  options: Choice<T>[];
  selected: T;
  onSelect: (value: T) => void;
}

function ChoiceGroup<
  T extends string | number | null
>({
  title,
  options,
  selected,
  onSelect,
}: ChoiceGroupProps<T>) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        {title}
      </Text>

      <View style={styles.options}>
        {options.map((option) => {
          const active =
            selected === option.value;

          return (
            <Pressable
              key={option.label}
              accessibilityRole="button"
              accessibilityState={{
                selected: active,
              }}
              onPress={() =>
                onSelect(option.value)
              }
              style={[
                styles.option,
                active && styles.activeOption,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  active &&
                    styles.activeOptionText,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function PackageFiltersModal({
  initialFilters,
  onApply,
  onClose,
}: Props) {
  const [draft, setDraft] =
    useState<PackageFilters>({
      ...initialFilters,
    });

  function updateFilter<
    K extends keyof PackageFilters
  >(
    key: K,
    value: PackageFilters[K]
  ) {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  return (
    <Modal
      visible
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.heading}>
            Filter Packages
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={onClose}
          >
            <Text style={styles.close}>
              ✕
            </Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <ChoiceGroup<number | null>
            title="Maximum Total Budget"
            selected={draft.maxBudget}
            onSelect={(value) =>
              updateFilter("maxBudget", value)
            }
            options={[
              {
                label: "Any",
                value: null,
              },
              {
                label: "₹6,000",
                value: 6000,
              },
              {
                label: "₹10,000",
                value: 10000,
              },
              {
                label: "₹15,000",
                value: 15000,
              },
              {
                label: "₹20,000",
                value: 20000,
              },
              {
                label: "₹30,000",
                value: 30000,
              },
            ]}
          />

          <Text style={styles.helper}>
            Budget applies to all selected
            travellers combined.
          </Text>

          <ChoiceGroup<number | null>
            title="Maximum Duration"
            selected={draft.maxDays}
            onSelect={(value) =>
              updateFilter("maxDays", value)
            }
            options={[
              {
                label: "Any",
                value: null,
              },
              {
                label: "2 Days",
                value: 2,
              },
              {
                label: "3 Days",
                value: 3,
              },
              {
                label: "4 Days",
                value: 4,
              },
              {
                label: "7 Days",
                value: 7,
              },
            ]}
          />

          <ChoiceGroup<
            PackageFilters["stayType"]
          >
            title="Accommodation"
            selected={draft.stayType}
            onSelect={(value) =>
              updateFilter("stayType", value)
            }
            options={[
              {
                label: "Any",
                value: "any",
              },
              {
                label: "Hotel",
                value: "hotel",
              },
              {
                label: "Camping",
                value: "camp",
              },
            ]}
          />

          <ChoiceGroup<
            PackageFilters["mealType"]
          >
            title="Meal Preferences"
            selected={draft.mealType}
            onSelect={(value) =>
              updateFilter("mealType", value)
            }
            options={[
              {
                label: "Any",
                value: "any",
              },
              {
                label: "Breakfast",
                value: "breakfast",
              },
              {
                label: "Breakfast & Dinner",
                value: "breakfast-dinner",
              },
            ]}
          />

          <ChoiceGroup<
            PackageFilters["sortBy"]
          >
            title="Sort By"
            selected={draft.sortBy}
            onSelect={(value) =>
              updateFilter("sortBy", value)
            }
            options={[
              {
                label: "Recommended",
                value: "recommended",
              },
              {
                label: "Price: Low to High",
                value: "price-low",
              },
              {
                label: "Price: High to Low",
                value: "price-high",
              },
              {
                label: "Shortest Duration",
                value: "duration",
              },
            ]}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            accessibilityRole="button"
            style={styles.resetButton}
            onPress={() =>
              setDraft({ ...defaultFilters })
            }
          >
            <Text style={styles.resetText}>
              Reset
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            style={styles.applyButton}
            onPress={() => onApply(draft)}
          >
            <Text style={styles.applyText}>
              Apply Filters
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  heading: {
    fontSize: 23,
    fontWeight: "800",
    color: colors.primary,
  },

  close: {
    fontSize: 22,
    color: colors.primary,
    padding: spacing.sm,
  },

  content: {
    padding: spacing.lg,
    gap: spacing.lg,
  },

  section: {
    gap: spacing.md,
  },

  sectionTitle: {
    fontSize: 17,
    color: colors.text,
    fontWeight: "700",
  },

  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },

  option: {
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: radius.md,
    backgroundColor: colors.soft,
  },

  activeOption: {
    backgroundColor: colors.primary,
  },

  optionText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "600",
  },

  activeOptionText: {
    color: colors.surface,
  },

  helper: {
    fontSize: 12,
    color: colors.muted,
    marginTop: -spacing.md,
  },

  footer: {
    flexDirection: "row",
    padding: spacing.md,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  resetButton: {
    flex: 1,
    padding: 15,
    alignItems: "center",
    backgroundColor: colors.soft,
    borderRadius: radius.md,
  },

  resetText: {
    color: colors.primary,
    fontWeight: "700",
  },

  applyButton: {
    flex: 2,
    padding: 15,
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.md,
  },

  applyText: {
    color: colors.surface,
    fontWeight: "700",
  },
});