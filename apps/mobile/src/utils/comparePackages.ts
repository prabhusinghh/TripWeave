import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import {
  travellerCounts,
} from "../types/travel";

export interface ComparedPackage {
  id: string;

  title: string;

  totalPrice: number;

  pricePerPerson: number;

  pricePerDay: number;

  pricePerPersonPerDay: number;
}

export function comparePackages(
  packages: TravelPackage[],
  travelType: TravelType
) {
  const guests =
    travellerCounts[travelType];

  const calculated: ComparedPackage[] =
    packages.map((trip) => {
      const totalPrice =
        trip.totalsInPaise[travelType];

      const pricePerPerson =
        totalPrice / guests;

      const pricePerDay =
        totalPrice / trip.days;

      const pricePerPersonPerDay =
        totalPrice / (guests * trip.days);

      return {
        id: trip.id,

        title: trip.title,

        totalPrice,

        pricePerPerson:
          Math.round(pricePerPerson),

        pricePerDay:
          Math.round(pricePerDay),

        pricePerPersonPerDay:
          Math.round(pricePerPersonPerDay),
      };
    });

  const lowestPrice =
    calculated.length > 0
      ? Math.min(
          ...calculated.map(
            (trip) => trip.totalPrice
          )
        )
      : null;

  const cheapestPackageIds = calculated
    .filter(
      (trip) => trip.totalPrice === lowestPrice
    )
    .map((trip) => trip.id);

  // Collect every distinct included facility.

  const allFacilities = Array.from(
    new Set(
      packages
        .flatMap((trip) => trip.inclusions)
        .map((facility) =>
          facility.trim().toLowerCase()
        )
    )
  );

  return {
    calculated,
    cheapestPackageIds,
    allFacilities,
  };
}