import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import type {
  PackageFilters,
} from "../types/filters";

import {
  calculatePricing,
} from "./calculatePricing";

export function filterPackages(
  packages: TravelPackage[],
  searchQuery: string,
  travelType: TravelType,
  filters: PackageFilters
): TravelPackage[] {
  const search = searchQuery
    .trim()
    .toLowerCase();

  // Calculate each price once for this operation.

  const pricedPackages = packages.map(
    (trip) => ({
      trip,
      price: calculatePricing(
        trip,
        travelType
      ),
    })
  );

  const filtered = pricedPackages.filter(
    ({ trip, price }) => {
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

      const matchesBudget =
        filters.maxBudget === null ||
        (
          price.mandatoryTotal !== null &&
          price.mandatoryTotal <=
            filters.maxBudget * 100
        );

      const matchesDuration =
        filters.maxDays === null ||
        trip.days <= filters.maxDays;

      const facilities = trip.inclusions
        .join(" ")
        .toLowerCase();

      const matchesStay =
        filters.stayType === "any" ||
        facilities.includes(filters.stayType);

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
    }
  );

  if (
    filters.sortBy === "price-low" ||
    filters.sortBy === "price-high"
  ) {
    filtered.sort((a, b) => {
      const first = a.price.mandatoryTotal;
      const second = b.price.mandatoryTotal;

      // Unknown prices always appear last.

      if (first === null && second === null) {
        return 0;
      }

      if (first === null) {
        return 1;
      }

      if (second === null) {
        return -1;
      }

      return filters.sortBy === "price-low"
        ? first - second
        : second - first;
    });
  }

  if (filters.sortBy === "duration") {
    filtered.sort(
      (a, b) => a.trip.days - b.trip.days
    );
  }

  return filtered.map(({ trip }) => trip);
}