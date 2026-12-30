export type ChargeUnit =
  | "person"
  | "booking";

export interface ChargeRule {
  id: string;

  label: string;

  amountInPaise: number;

  unit: ChargeUnit;
}

export interface PricingRule {
  mandatoryComplete: boolean;

  mandatoryCharges: ChargeRule[];

  optionalCharges: ChargeRule[];
}

export interface CalculatedCharge {
  id: string;

  label: string;

  unitPrice: number;

  quantity: number;

  total: number;

  unit: ChargeUnit;
}

export interface PriceQuote {
  basePrice: number;

  guests: number;

  mandatoryCharges: CalculatedCharge[];

  optionalCharges: CalculatedCharge[];

  mandatoryFees: number | null;

  mandatoryTotal: number | null;

  perPerson: number | null;

  perPersonPerDay: number | null;
}