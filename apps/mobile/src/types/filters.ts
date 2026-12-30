export type SortOption =
  | "recommended"
  | "price-low"
  | "price-high"
  | "duration";

export type StayFilter =
  | "any"
  | "hotel"
  | "camp";

export type MealFilter =
  | "any"
  | "breakfast"
  | "breakfast-dinner";

export interface PackageFilters {
  maxBudget: number | null;
  maxDays: number | null;
  stayType: StayFilter;
  mealType: MealFilter;
  sortBy: SortOption;
}

export const defaultFilters: PackageFilters = {
  maxBudget: null,
  maxDays: null,
  stayType: "any",
  mealType: "any",
  sortBy: "recommended",
};