import { StatusBar } from "expo-status-bar";

import {
  SafeAreaProvider,
} from "react-native-safe-area-context";

import AppNavigator from "./src/navigation/AppNavigator";

import {
  TripSelectionProvider,
} from "./src/context/TripSelectionContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <TripSelectionProvider>
        <StatusBar style="dark" />

        <AppNavigator />
      </TripSelectionProvider>
    </SafeAreaProvider>
  );
}