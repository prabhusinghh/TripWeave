# Session 1.2: Reusable cards and typed fixtures

## Upgrade
Back up App.tsx if you made edits. Stop Metro. Copy App.tsx, src/, package.json and package-lock.json from the archive's apps/mobile into your existing apps/mobile. Keep your existing Git history and personal changes. If you prefer a fresh copy, extract the archive to a separate directory.

From apps/mobile, run npm ci, npm run typecheck and npm start. Expo SDK 58 stays unchanged. The new dependency react-native-safe-area-context handles device insets.

## Files
- src/theme/index.ts: shared color, spacing and radius constants.
- src/types/travel.ts: package interface, travel type union and group sizes.
- src/data/packages.ts: three fictional packages.
- src/utils/formatMoney.ts: INR formatter for integer paise.
- src/components/TravelTypeSelector.tsx: controlled selection UI.
- src/components/PackageCard.tsx: reusable presentation for a single trip.
- src/screens/HomeScreen.tsx: owns the travelType state and renders FlatList.
- App.tsx: app shell with safe area provider.

## Test all three rows
| Package | Solo | Couple | Group (4) |
|---|---:|---:|---:|
| Mountain Escape | ₹8,999 | ₹16,499 | ₹30,000 |
| River Retreat | ₹5,499 | ₹9,999 | ₹18,000 |
| Pink City Weekend | ₹6,499 | ₹11,999 | ₹22,000 |

Verify the page scrolls, group selection updates all prices, and card IDs remain stable. Add a fourth package object yourself. The list should show it with no change to the card component.

This is a local UI with fixed example rates. Real search, live prices, inventory, navigation and booking come in future lessons.

## Concepts
A parent passes props to reusable children. A controlled child requests updates through a callback. The price is derived from data and state, so it does not need a second state variable. FlatList virtualizes offscreen content for larger lists. extraData declares the external selection dependency. Stable ID keys help React reconcile list items.

Next checkpoint: navigation and a package detail screen.
