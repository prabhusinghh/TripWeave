import type { TravelType } from "../types/travel";

export type ExploreStackParamList = {
  Home: undefined;

  PackageDetails: {
    packageId: string;
    travelType: TravelType;
  };

  PlannerProfile: {
    plannerName: string;
  };
};

export type MainTabParamList = {
  Explore: undefined;
  MyTrips: undefined;
  Profile: undefined;
};