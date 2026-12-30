import type {
  TravelPackage,
} from "../types/travel";

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null
  );
}

function isNonNegativeInteger(
  value: unknown
): value is number {
  return (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value >= 0
  );
}

function isTravelPackage(
  value: unknown
): value is TravelPackage {
  if (!isRecord(value)) {
    return false;
  }

  const prices = value.totalsInPaise;

  if (!isRecord(prices)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.origin === "string" &&
    typeof value.destination === "string" &&
    typeof value.region === "string" &&
    typeof value.planner === "string" &&

    isNonNegativeInteger(value.days) &&
    value.days > 0 &&

    isNonNegativeInteger(value.nights) &&

    Array.isArray(value.inclusions) &&
    value.inclusions.every(
      (item: unknown) =>
        typeof item === "string"
    ) &&

    isNonNegativeInteger(prices.Solo) &&
    isNonNegativeInteger(prices.Couple) &&
    isNonNegativeInteger(prices.Group)
  );
}

export async function fetchPackages(
  signal?: AbortSignal
): Promise<TravelPackage[]> {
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
    `${baseUrl}/api/packages`,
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
      `Request failed: ${response.status}`
    );
  }

  const result: unknown =
    await response.json();

  if (
    !isRecord(result) ||
    !Array.isArray(result.data) ||
    !result.data.every(isTravelPackage)
  ) {
    throw new Error(
      "Invalid package response from server"
    );
  }

  return result.data;
}