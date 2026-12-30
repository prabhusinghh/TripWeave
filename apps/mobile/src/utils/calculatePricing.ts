import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import {
  travellerCounts,
} from "../types/travel";

import type {
  PriceQuote,
} from "../types/pricing";

import { formatMoney } from "./formatMoney";

export function calculatePricing(
  trip: TravelPackage,
  travelType: TravelType
): PriceQuote {
  const serverQuote =
    trip.quotes?.[travelType];

  if (serverQuote) {
    return serverQuote;
  }

  // No server quote is available.
  // Do not assume that additional charges
  // are zero.

  return {
    basePrice:
      trip.totalsInPaise[travelType],

    guests:
      travellerCounts[travelType],

    mandatoryCharges: [],

    optionalCharges: [],

    mandatoryFees: null,

    mandatoryTotal: null,

    perPerson: null,

    perPersonPerDay: null,
  };
}

export function formatQuote(
  amount: number | null
): string {
  return amount === null
    ? "Quote required"
    : formatMoney(amount);
}