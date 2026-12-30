import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import type {
  PackageFilters,
} from "../types/filters";

export function filterPackages(
  packages: TravelPackage[],
  searchQuery: string,
  travelType: TravelType,
  filters: PackageFilters
): TravelPackage[] {
  const search = searchQuery
    .trim()
    .toLowerCase();

  const filtered = packages.filter((trip) => {
    // Search by destination, planner,
    // origin, region and package title.

    const searchText = [
      trip.title,
      trip.origin,
      trip.destination,
      trip.region,
      trip.planner,
      ...trip.inclusions,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = search
      .split(/\s+/)
      .every((word) =>
        searchText.includes(word)
      );

    // Filter against the total price
    // for the selected travel type.

    const totalPrice =
      trip.totalsInPaise[travelType];

    const matchesBudget =
      filters.maxBudget === null ||
      totalPrice <= filters.maxBudget * 100;

    // Maximum trip duration

    const matchesDuration =
      filters.maxDays === null ||
      trip.days <= filters.maxDays;

    const facilities = trip.inclusions
      .join(" ")
      .toLowerCase();

    // Accommodation filter

    const matchesStay =
      filters.stayType === "any" ||
      facilities.includes(filters.stayType);

    // Food filter

    let matchesMeals = true;

    if (filters.mealType === "breakfast") {
      matchesMeals =
        facilities.includes("breakfast");
    }

    if (
      filters.mealType === "breakfast-dinner"
    ) {
      matchesMeals =
        facilities.includes("breakfast") &&
        facilities.includes("dinner");
    }

    return (
      matchesSearch &&
      matchesBudget &&
      matchesDuration &&
      matchesStay &&
      matchesMeals
    );
  });

  switch (filters.sortBy) {
    case "price-low":
      return [...filtered].sort(
        (a, b) =>
          a.totalsInPaise[travelType] -
          b.totalsInPaise[travelType]
      );

    case "price-high":
      return [...filtered].sort(
        (a, b) =>
          b.totalsInPaise[travelType] -
          a.totalsInPaise[travelType]
      );

    case "duration":
      return [...filtered].sort(
        (a, b) => a.days - b.days
      );

    default:
      return filtered;
  }
}