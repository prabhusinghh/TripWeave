import type {
  TravelPackage,
  TravelType,
} from "../types/travel";

import type {
  PackageFilters,
} from "../types/filters";

import {
  defaultFilters,
} from "../types/filters";

import {
  packagePageSchema,
  packageDetailResponseSchema,
} from "./packageSchemas";

import type {
  PackagePage,
} from "./packageSchemas";

async function requestJson(
  path: string,
  signal?: AbortSignal
): Promise<unknown> {
  const apiUrl =
    process.env.EXPO_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error(
      "EXPO_PUBLIC_API_URL is not configured"
    );
  }

  const baseUrl = apiUrl.replace(
    /\/+$/,
    ""
  );

  const response = await fetch(
    `${baseUrl}${path}`,
    {
      method: "GET",

      headers: {
        Accept: "application/json",
      },

      signal,
    }
  );

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status}`
    );
  }

  return response.json();
}

export async function fetchPackagePage(
  searchQuery: string,
  travelType: TravelType,
  filters: PackageFilters,
  page: number,
  limit: number = 10,
  signal?: AbortSignal
): Promise<PackagePage> {
  const params = new URLSearchParams();

  params.set("q", searchQuery.trim());

  params.set(
    "travelType",
    travelType
  );

  params.set(
    "stayType",
    filters.stayType
  );

  params.set(
    "mealType",
    filters.mealType
  );

  params.set(
    "sortBy",
    filters.sortBy
  );

  params.set(
    "page",
    String(page)
  );

  params.set(
    "limit",
    String(limit)
  );

  if (filters.maxBudget !== null) {
    params.set(
      "maxBudget",
      String(filters.maxBudget)
    );
  }

  if (filters.maxDays !== null) {
    params.set(
      "maxDays",
      String(filters.maxDays)
    );
  }

  const result = await requestJson(
    `/api/packages?${params.toString()}`,
    signal
  );

  return packagePageSchema.parse(result);
}

// Used by CatalogContext for the existing
// wishlist, comparison and planner screens.

export async function fetchPackages(
  signal?: AbortSignal
): Promise<TravelPackage[]> {
  const packages: TravelPackage[] = [];

  let page = 1;

  let hasNext = true;

  while (hasNext) {
    const result =
      await fetchPackagePage(
        "",
        "Solo",
        defaultFilters,
        page,
        50,
        signal
      );

    packages.push(...result.data);

    hasNext =
      result.pagination.hasNext;

    page++;
  }

  return packages;
}

export async function fetchPackageDetails(
  packageId: string,
  signal?: AbortSignal
) {
  const result = await requestJson(
    `/api/packages/${encodeURIComponent(packageId)}`,
    signal
  );

  const parsed =
    packageDetailResponseSchema.parse(
      result
    );

  return parsed.data;
}