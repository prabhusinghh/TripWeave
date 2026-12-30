import type {
  PackageDetails,
} from "../types/travel";

export const packageDetails: Partial<
  Record<string, PackageDetails>
> = {
  "manali-01": {
    itinerary: [
      {
        day: 1,
        title: "Delhi to Manali",
        activities: [
          {
            time: "6:00 PM",
            title: "Reporting at pickup point",
            description: "Meet the trip coordinator.",
          },
          {
            time: "7:00 PM",
            title: "Volvo departure",
            description: "Overnight journey to Manali.",
          },
        ],
      },

      {
        day: 2,
        title: "Manali Local Sightseeing",
        activities: [
          {
            time: "9:00 AM",
            title: "Hotel check-in",
            description: "Room allocation and breakfast.",
          },
          {
            time: "11:00 AM",
            title: "Hadimba Temple",
            description: "Visit the temple and surrounding forest.",
          },
          {
            time: "2:00 PM",
            title: "Mall Road",
            description: "Shopping and local exploration.",
          },
          {
            time: "8:00 PM",
            title: "Dinner",
            description: "Dinner at the accommodation.",
          },
        ],
      },

      {
        day: 3,
        title: "Solang Valley",
        activities: [
          {
            time: "8:00 AM",
            title: "Breakfast",
            description: "Breakfast at the hotel.",
          },
          {
            time: "10:00 AM",
            title: "Solang Valley",
            description: "Sightseeing and optional adventure activities.",
          },
          {
            time: "7:00 PM",
            title: "Return to hotel",
            description: "Relax and enjoy dinner.",
          },
        ],
      },

      {
        day: 4,
        title: "Departure",
        activities: [
          {
            time: "9:00 AM",
            title: "Hotel checkout",
            description: "Complete checkout formalities.",
          },
          {
            time: "10:00 AM",
            title: "Return journey",
            description: "Departure towards Delhi.",
          },
        ],
      },
    ],

    accommodation: {
      name: "Mountain View Hotel",
      category: "Standard hotel",
      roomType: "Shared or private, subject to confirmation",
      nights: 2,
      amenities: [
        "Wi-Fi",
        "Hot water",
        "Attached bathroom",
        "Restaurant",
      ],
    },

    meals: {
      breakfast: 2,
      lunch: 0,
      dinner: 2,

      dietaryOptions: [
        "Vegetarian",
        "Non-vegetarian on request",
      ],
    },

    transport: {
      type: "AC Volvo Bus",
      pickup: "Delhi",
      drop: "Delhi",
      localTransport: "Shared cab",
    },

    exclusions: [
      "Adventure activity charges",
      "Lunch",
      "Personal expenses",
      "Travel insurance",
    ],
  },

  "rishikesh-01": {
    itinerary: [
      {
        day: 1,
        title: "Arrival and Camping",
        activities: [
          {
            time: "7:00 AM",
            title: "Departure from Delhi",
            description: "Travel by shared vehicle.",
          },
          {
            time: "2:00 PM",
            title: "Camp check-in",
            description: "Tent allocation and relaxation.",
          },
        ],
      },

      {
        day: 2,
        title: "Riverside Exploration",
        activities: [
          {
            time: "8:00 AM",
            title: "Breakfast",
            description: "Breakfast at the campsite.",
          },
          {
            time: "10:00 AM",
            title: "River walk",
            description: "Guided riverside exploration.",
          },
        ],
      },

      {
        day: 3,
        title: "Return Journey",
        activities: [
          {
            time: "8:00 AM",
            title: "Breakfast",
            description: "Final breakfast at camp.",
          },
          {
            time: "10:00 AM",
            title: "Checkout",
            description: "Departure for Delhi.",
          },
        ],
      },
    ],

    accommodation: {
      name: "Riverside Camp",
      category: "Camping",
      roomType: "Shared tent",
      nights: 2,
      amenities: [
        "Charging points",
        "Common washrooms",
        "Outdoor seating",
      ],
    },

    meals: {
      breakfast: 2,
      lunch: 0,
      dinner: 0,
      dietaryOptions: ["Vegetarian"],
    },

    transport: {
      type: "Shared tempo traveller",
      pickup: "Delhi",
      drop: "Delhi",
      localTransport: "Walking and shared vehicle",
    },

    exclusions: [
      "Rafting charges",
      "Lunch and dinner",
      "Personal expenses",
    ],
  },

  "jaipur-01": {
    itinerary: [
      {
        day: 1,
        title: "Arrival in Jaipur",
        activities: [
          {
            time: "7:00 AM",
            title: "Departure from Delhi",
            description: "Journey to Jaipur.",
          },
          {
            time: "1:00 PM",
            title: "Hotel check-in",
            description: "Check in and explore the local market.",
          },
        ],
      },

      {
        day: 2,
        title: "Heritage Sightseeing",
        activities: [
          {
            time: "8:00 AM",
            title: "Breakfast",
            description: "Breakfast at the hotel.",
          },
          {
            time: "10:00 AM",
            title: "Amber Fort",
            description: "Guided heritage sightseeing.",
          },
          {
            time: "2:00 PM",
            title: "City Palace",
            description: "Explore the palace area.",
          },
        ],
      },

      {
        day: 3,
        title: "Shopping and Departure",
        activities: [
          {
            time: "8:00 AM",
            title: "Breakfast",
            description: "Final breakfast at the hotel.",
          },
          {
            time: "10:00 AM",
            title: "Checkout",
            description: "Local shopping before departure.",
          },
        ],
      },
    ],

    accommodation: {
      name: "Pink City Hotel",
      category: "Standard hotel",
      roomType: "Double or shared occupancy",
      nights: 2,
      amenities: [
        "Wi-Fi",
        "Air conditioning",
        "Attached bathroom",
      ],
    },

    meals: {
      breakfast: 2,
      lunch: 0,
      dinner: 0,
      dietaryOptions: ["Vegetarian"],
    },

    transport: {
      type: "Shared cab",
      pickup: "Delhi",
      drop: "Delhi",
      localTransport: "Shared sightseeing vehicle",
    },

    exclusions: [
      "Monument entry tickets",
      "Lunch and dinner",
      "Shopping expenses",
    ],
  },
};