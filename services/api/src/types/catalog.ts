import type {
  TravelPackage,
  TravelType,
} from "./travel";

import type {
  PriceQuote,
} from "./pricing";

export interface CatalogPackage
  extends TravelPackage {

  quotes: Record<
    TravelType,
    PriceQuote
  >;
}

export interface Pagination {
  page: number;

  limit: number;

  total: number;

  totalPages: number;

  hasNext: boolean;
}