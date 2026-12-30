import type { PriceQuote } from "./pricing";
export const travelTypes = [
  "Solo",
  "Couple",
  "Group",
] as const;

export type TravelType =
  (typeof travelTypes)[number];

export const travellerCounts: Record<
  TravelType,
  number
> = {
  Solo: 1,
  Couple: 2,
  Group: 4,
};

export interface TravelPackage {
  id: string;
  title: string;
  origin: string;
  destination: string;
  region: string;
  planner: string;
  days: number;
  nights: number;
  inclusions: string[];
  totalsInPaise: Record<TravelType, number>;
  quotes?: Record<TravelType, PriceQuote>;
}

// Day-wise itinerary

export interface TripActivity {
  time: string;
  title: string;
  description: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: TripActivity[];
}

// Accommodation

export interface Accommodation {
  name: string;
  category: string;
  roomType: string;
  nights: number;
  amenities: string[];
}

// Food

export interface MealPlan {
  breakfast: number;
  lunch: number;
  dinner: number;
  dietaryOptions: string[];
}

// Transportation

export interface TransportDetails {
  type: string;
  pickup: string;
  drop: string;
  localTransport: string;
}

// Complete package details

export interface PackageDetails {
  itinerary: ItineraryDay[];
  accommodation: Accommodation;
  meals: MealPlan;
  transport: TransportDetails;
  exclusions: string[];
}