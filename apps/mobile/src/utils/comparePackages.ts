import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import {
  calculatePricing,
} from "./calculatePricing";

export function comparePackages(
  packages: TravelPackage[],
  travelType: TravelType
) {
  const calculated = packages.map((trip) => {
    const price = calculatePricing(
      trip,
      travelType
    );

    return {
      id: trip.id,

      title: trip.title,

      basePrice: price.basePrice,

      mandatoryFees: price.mandatoryFees,

      totalPrice: price.mandatoryTotal,

      pricePerPerson: price.perPerson,

      pricePerDay:
        price.mandatoryTotal === null
          ? null
          : Math.round(
              price.mandatoryTotal / trip.days
            ),

      pricePerPersonPerDay:
        price.perPersonPerDay,
    };
  });

  const knownPrices = calculated
    .map((trip) => trip.totalPrice)
    .filter(
      (price): price is number =>
        price !== null
    );

  const lowestPrice =
    knownPrices.length > 0
      ? Math.min(...knownPrices)
      : null;

  const cheapestPackageIds =
    lowestPrice === null
      ? []
      : calculated
          .filter(
            (trip) =>
              trip.totalPrice === lowestPrice
          )
          .map((trip) => trip.id);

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