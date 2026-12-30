import AsyncStorage from
  "@react-native-async-storage/async-storage";

const WISHLIST_KEY = "@tripweave/wishlist/v1";

export async function loadWishlist():
Promise<string[]> {
  const storedData =
    await AsyncStorage.getItem(WISHLIST_KEY);

  if (storedData === null) {
    return [];
  }

  const parsed: unknown =
    JSON.parse(storedData);

  if (!Array.isArray(parsed)) {
    throw new Error("Invalid wishlist format");
  }

  const validIds = parsed.filter(
    (id): id is string =>
      typeof id === "string"
  );

  return Array.from(new Set(validIds));
}

export async function saveWishlist(
  wishlistIds: string[]
): Promise<void> {
  await AsyncStorage.setItem(
    WISHLIST_KEY,
    JSON.stringify(wishlistIds)
  );
}