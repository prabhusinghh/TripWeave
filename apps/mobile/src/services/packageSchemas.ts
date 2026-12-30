import { z } from "zod";

const moneySchema =
  z.number().int().nonnegative();

const chargeSchema = z.object({
  id: z.string(),

  label: z.string(),

  unitPrice: moneySchema,

  quantity: z.number().int().positive(),

  total: moneySchema,

  unit: z.enum([
    "person",
    "booking",
  ]),
});

export const priceQuoteSchema = z.object({
  basePrice: moneySchema,

  guests: z.number().int().positive(),

  mandatoryCharges: z.array(chargeSchema),

  optionalCharges: z.array(chargeSchema),

  mandatoryFees: moneySchema.nullable(),

  mandatoryTotal: moneySchema.nullable(),

  perPerson: moneySchema.nullable(),

  perPersonPerDay: moneySchema.nullable(),
});

export const catalogPackageSchema = z.object({
  id: z.string(),

  title: z.string(),

  origin: z.string(),

  destination: z.string(),

  region: z.string(),

  planner: z.string(),

  days: z.number().int().positive(),

  nights: z.number().int().nonnegative(),

  inclusions: z.array(z.string()),

  totalsInPaise: z.object({
    Solo: moneySchema,
    Couple: moneySchema,
    Group: moneySchema,
  }),

  quotes: z.object({
    Solo: priceQuoteSchema,
    Couple: priceQuoteSchema,
    Group: priceQuoteSchema,
  }),
});

const activitySchema = z.object({
  time: z.string(),

  title: z.string(),

  description: z.string(),
});

const detailsSchema = z.object({
  itinerary: z.array(
    z.object({
      day: z.number().int().positive(),

      title: z.string(),

      activities: z.array(activitySchema),
    })
  ),

  accommodation: z.object({
    name: z.string(),

    category: z.string(),

    roomType: z.string(),

    nights: z.number().int().nonnegative(),

    amenities: z.array(z.string()),
  }),

  meals: z.object({
    breakfast: z.number().int().nonnegative(),

    lunch: z.number().int().nonnegative(),

    dinner: z.number().int().nonnegative(),

    dietaryOptions: z.array(z.string()),
  }),

  transport: z.object({
    type: z.string(),

    pickup: z.string(),

    drop: z.string(),

    localTransport: z.string(),
  }),

  exclusions: z.array(z.string()),
});

export const packagePageSchema = z.object({
  success: z.literal(true),

  count: z.number().int().nonnegative(),

  data: z.array(catalogPackageSchema),

  pagination: z.object({
    page: z.number().int().positive(),

    limit: z.number().int().positive(),

    total: z.number().int().nonnegative(),

    totalPages:
      z.number().int().nonnegative(),

    hasNext: z.boolean(),
  }),
});

export const packageDetailResponseSchema =
  z.object({
    success: z.literal(true),

    data: z.object({
      package: catalogPackageSchema,

      details: detailsSchema.nullable(),
    }),
  });

export type PackagePage = z.infer<
  typeof packagePageSchema
>;

export type PackageDetailResponse =
  z.infer<typeof packageDetailResponseSchema>;