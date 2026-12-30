import type {
  PricingRule,
} from "../types/pricing";

// Fictional charges for development.

export const pricingRules: Partial<
  Record<string, PricingRule>
> = {
  "manali-01": {
    mandatoryComplete: true,

    mandatoryCharges: [
      {
        id: "coordination",
        label: "Trip coordination fee",
        amountInPaise: 30000,
        unit: "person",
      },
      {
        id: "booking",
        label: "Booking fee",
        amountInPaise: 40000,
        unit: "booking",
      },
    ],

    optionalCharges: [
      {
        id: "adventure",
        label: "Adventure activities estimate",
        amountInPaise: 150000,
        unit: "person",
      },
      {
        id: "lunch",
        label: "Lunch expense estimate",
        amountInPaise: 50000,
        unit: "person",
      },
    ],
  },

  "rishikesh-01": {
    mandatoryComplete: true,

    mandatoryCharges: [
      {
        id: "coordination",
        label: "Trip coordination fee",
        amountInPaise: 20000,
        unit: "person",
      },
      {
        id: "booking",
        label: "Booking fee",
        amountInPaise: 30000,
        unit: "booking",
      },
    ],

    optionalCharges: [
      {
        id: "rafting",
        label: "Rafting estimate",
        amountInPaise: 90000,
        unit: "person",
      },
      {
        id: "meals",
        label: "Additional meals estimate",
        amountInPaise: 60000,
        unit: "person",
      },
    ],
  },

  "jaipur-01": {
    mandatoryComplete: true,

    mandatoryCharges: [
      {
        id: "coordination",
        label: "Trip coordination fee",
        amountInPaise: 25000,
        unit: "person",
      },
      {
        id: "booking",
        label: "Booking fee",
        amountInPaise: 35000,
        unit: "booking",
      },
    ],

    optionalCharges: [
      {
        id: "tickets",
        label: "Monument tickets estimate",
        amountInPaise: 50000,
        unit: "person",
      },
      {
        id: "meals",
        label: "Additional meals estimate",
        amountInPaise: 60000,
        unit: "person",
      },
    ],
  },
};