import { NavigationContainer } from "@react-navigation/native";

import {
  createNativeStackNavigator,
} from "@react-navigation/native-stack";

import {
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/HomeScreen";

import PackageDetailsScreen from "../screens/PackageDetailsScreen";

import PlannerProfileScreen from "../screens/PlannerProfileScreen";

import MyTripsScreen from "../screens/MyTripsScreen";

import ProfileScreen from "../screens/ProfileScreen";

import {
  ExploreStackParamList,
  MainTabParamList,
} from "./types";

import { colors } from "../theme";
import WishlistScreen from "../screens/WishlistScreen";

import CompareScreen from "../screens/CompareScreen";

const Stack =
  createNativeStackNavigator<ExploreStackParamList>();

const Tab =
  createBottomTabNavigator<MainTabParamList>();

function ExploreNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerTintColor: colors.primary,
        headerStyle: {
          backgroundColor: colors.surface,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="PackageDetails"
        component={PackageDetailsScreen}
        options={{
          title: "Package Details",
          headerShown: true,
          headerBackVisible: true,
        }}
      />

      <Stack.Screen
        name="PlannerProfile"
        component={PlannerProfileScreen}
        options={{
          title: "Travel Planner",
          headerShown: true,
          headerBackVisible: true,
        }}
      />

      <Stack.Screen
        name="Wishlist"
        component={WishlistScreen}
        options={{
          title: "Saved Packages",
          headerShown: true,
          headerBackVisible: true,
        }}
      />

      <Stack.Screen
        name="Compare"
        component={CompareScreen}
        options={{
          title: "Compare Packages",
          headerShown: true,
          headerBackVisible: true,
        }}
      />
    </Stack.Navigator>
  );
}


export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,

          tabBarActiveTintColor:
            colors.primary,

          tabBarInactiveTintColor:
            colors.muted,

         tabBarIcon: () => null,

          tabBarLabelPosition: "beside-icon",

          tabBarLabelStyle: {
            fontSize: 13,
            fontWeight: "600",
          },
        }}
      >
        <Tab.Screen
          name="Explore"
          component={ExploreNavigator}
          options={{
            title: "Explore",
          }}
        />

        <Tab.Screen
          name="MyTrips"
          component={MyTripsScreen}
          options={{
            title: "My Trips",
          }}
        />

        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}