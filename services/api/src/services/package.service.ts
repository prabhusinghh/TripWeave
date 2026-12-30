import { packages } from "../data/packages";

import {
  packageDetails,
} from "../data/packageDetails";

import {
  pricingRules,
} from "../data/pricingRules";

import {
  AppError,
} from "../utils/AppError";

export function getAllPackages() {
  return packages;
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
    package: trip,

    details:
      packageDetails[packageId] ?? null,

    pricingRule:
      pricingRules[packageId] ?? null,
  };
}