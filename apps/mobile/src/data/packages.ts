import type {
  TravelPackage,
} from "../types/travel";

export const packages: TravelPackage[] = [
  {
    id: "manali-01",

    title: "Mountain Escape",

    origin: "Delhi",

    destination: "Manali",

    region: "Himachal Pradesh",

    planner: "North Ridge Travels",

    days: 4,

    nights: 3,

    inclusions: [
      "Hotel stay",
      "Breakfast & dinner",
      "Volvo bus",
      "Sightseeing",
    ],

    totalsInPaise: {
      Solo: 899900,
      Couple: 1649900,
      Group: 3000000,
    },
  },

  {
    id: "rishikesh-01",

    title: "River Retreat",

    origin: "Delhi",

    destination: "Rishikesh",

    region: "Uttarakhand",

    planner: "Riverbend Holidays",

    days: 3,

    nights: 2,

    inclusions: [
      "Camp stay",
      "Breakfast",
      "Shared transport",
      "River walk",
    ],

    totalsInPaise: {
      Solo: 549900,
      Couple: 999900,
      Group: 1800000,
    },
  },

  {
    id: "jaipur-01",

    title: "Pink City Weekend",

    origin: "Delhi",

    destination: "Jaipur",

    region: "Rajasthan",

    planner: "Amber Trails",

    days: 3,

    nights: 2,

    inclusions: [
      "Hotel stay",
      "Breakfast",
      "Shared cab",
      "Guided sightseeing",
    ],

    totalsInPaise: {
      Solo: 649900,
      Couple: 1199900,
      Group: 2200000,
    },
  },
];