import { z } from "zod";

function integerParam(
  minimum: number,
  maximum: number
) {
  return z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(
      z.number()
        .int()
        .min(minimum)
        .max(maximum)
    );
}

export const travelTypeSchema = z.enum([
  "Solo",
  "Couple",
  "Group",
]);

export const packageQuerySchema = z.strictObject({
  q: z.string().trim().max(100).default(""),

  travelType: travelTypeSchema.default("Solo"),

  maxBudget: integerParam(
    0,
    100000000
  ).optional(),

  maxDays: integerParam(
    1,
    365
  ).optional(),

  stayType: z.enum([
    "any",
    "hotel",
    "camp",
  ]).default("any"),

  mealType: z.enum([
    "any",
    "breakfast",
    "breakfast-dinner",
  ]).default("any"),

  sortBy: z.enum([
    "recommended",
    "price-low",
    "price-high",
    "duration",
  ]).default("recommended"),

  page: integerParam(
    1,
    100000
  ).default(1),

  limit: integerParam(
    1,
    50
  ).default(10),
});

export type PackageQuery = z.infer<
  typeof packageQuerySchema
>;