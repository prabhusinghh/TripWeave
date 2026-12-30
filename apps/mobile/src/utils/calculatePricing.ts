import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import {
  travellerCounts,
} from "../types/travel";

import type {
  ChargeRule,
  CalculatedCharge,
  PriceQuote,
} from "../types/pricing";

import {
  pricingRules,
} from "../data/pricingRules";

import { formatMoney } from "./formatMoney";

function calculateCharge(
  charge: ChargeRule,
  guests: number
): CalculatedCharge {
  const quantity =
    charge.unit === "person"
      ? guests
      : 1;

  return {
    id: charge.id,

    label: charge.label,

    unitPrice: charge.amountInPaise,

    quantity,

    total:
      charge.amountInPaise * quantity,

    unit: charge.unit,
  };
}

export function calculatePricing(
  trip: TravelPackage,
  travelType: TravelType
): PriceQuote {
  const guests =
    travellerCounts[travelType];

  const basePrice =
    trip.totalsInPaise[travelType];

  const rules = pricingRules[trip.id];

  const mandatoryCharges =
    (rules?.mandatoryCharges ?? []).map(
      (charge) =>
        calculateCharge(charge, guests)
    );

  const optionalCharges =
    (rules?.optionalCharges ?? []).map(
      (charge) =>
        calculateCharge(charge, guests)
    );

  const mandatoryFees =
    rules?.mandatoryComplete === true
      ? mandatoryCharges.reduce(
          (sum, charge) =>
            sum + charge.total,
          0
        )
      : null;

  const mandatoryTotal =
    mandatoryFees === null
      ? null
      : basePrice + mandatoryFees;

  return {
    basePrice,
    guests,
    mandatoryCharges,
    optionalCharges,
    mandatoryFees,
    mandatoryTotal,

    perPerson:
      mandatoryTotal === null
        ? null
        : Math.round(
            mandatoryTotal / guests
          ),

    perPersonPerDay:
      mandatoryTotal === null
        ? null
        : Math.round(
            mandatoryTotal /
              (guests * trip.days)
          ),
  };
}

export function formatQuote(
  amount: number | null
): string {
  return amount === null
    ? "Quote required"
    : formatMoney(amount);
}