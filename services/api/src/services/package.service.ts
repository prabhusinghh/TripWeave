import { packages } from "../data/packages";

import {
  packageDetails,
} from "../data/packageDetails";

import {
  pricingRules,
} from "../data/pricingRules";

import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import type {
  CatalogPackage,
  Pagination,
} from "../types/catalog";

import type {
  PackageQuery,
} from "../validation/package.validation";

import {
  calculatePackagePrice,
} from "./pricing.service";

import {
  AppError,
} from "../utils/AppError";

function createCatalogPackage(
  trip: TravelPackage
): CatalogPackage {
  return {
    ...trip,

    quotes: {
      Solo: calculatePackagePrice(
        trip,
        "Solo"
      ),

      Couple: calculatePackagePrice(
        trip,
        "Couple"
      ),

      Group: calculatePackagePrice(
        trip,
        "Group"
      ),
    },
  };
}

export function getAllPackages(
  query: PackageQuery
) {
  const search = query.q.toLowerCase();

  const catalog = packages.map(
    createCatalogPackage
  );

  const filtered = catalog.filter(
    (trip) => {
      const details =
        packageDetails[trip.id];

      const price =
        trip.quotes[query.travelType];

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
        query.maxBudget === undefined ||
        (
          price.mandatoryTotal !== null &&
          price.mandatoryTotal <=
            query.maxBudget * 100
        );

      const matchesDuration =
        query.maxDays === undefined ||
        trip.days <= query.maxDays;

      const accommodation =
        details?.accommodation.category
          .toLowerCase() ?? "";

      const matchesStay =
        query.stayType === "any" ||
        accommodation.includes(
          query.stayType
        );

      let matchesMeals = true;

      if (
        query.mealType === "breakfast"
      ) {
        matchesMeals =
          (details?.meals.breakfast ?? 0) > 0;
      }

      if (
        query.mealType === "breakfast-dinner"
      ) {
        matchesMeals =
          (details?.meals.breakfast ?? 0) > 0 &&
          (details?.meals.dinner ?? 0) > 0;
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
    query.sortBy === "price-low" ||
    query.sortBy === "price-high"
  ) {
    filtered.sort((a, b) => {
      const first =
        a.quotes[query.travelType]
          .mandatoryTotal;

      const second =
        b.quotes[query.travelType]
          .mandatoryTotal;

      if (
        first === null &&
        second === null
      ) {
        return a.id.localeCompare(b.id);
      }

      if (first === null) {
        return 1;
      }

      if (second === null) {
        return -1;
      }

      const difference =
        query.sortBy === "price-low"
          ? first - second
          : second - first;

      return (
        difference ||
        a.id.localeCompare(b.id)
      );
    });
  }

  if (query.sortBy === "duration") {
    filtered.sort(
      (a, b) =>
        a.days - b.days ||
        a.id.localeCompare(b.id)
    );
  }

  const total = filtered.length;

  const start =
    (query.page - 1) * query.limit;

  const data = filtered.slice(
    start,
    start + query.limit
  );

  const pagination: Pagination = {
    page: query.page,

    limit: query.limit,

    total,

    totalPages: Math.ceil(
      total / query.limit
    ),

    hasNext:
      start + query.limit < total,
  };

  return {
    data,
    pagination,
  };
}

export function getPackageById(
  packageId: string
) {
  const trip = packages.find(
    (item) => item.id === packageId
  );

  if (!trip) {
    throw new AppError(
      "Travel package not found",
      404
    );
  }

  return {
    package: createCatalogPackage(trip),

    details:
      packageDetails[packageId] ?? null,

    pricingRule:
      pricingRules[packageId] ?? null,
  };
}

export function getPackageQuote(
  packageId: string,
  travelType: TravelType
) {
  const trip = packages.find(
    (item) => item.id === packageId
  );

  if (!trip) {
    throw new AppError(
      "Travel package not found",
      404
    );
  }

  return calculatePackagePrice(
    trip,
    travelType
  );
}