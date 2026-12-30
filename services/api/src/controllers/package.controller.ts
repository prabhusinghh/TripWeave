import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { z } from "zod";

import {
  getAllPackages,
  getPackageById,
  getPackageQuote,
} from "../services/package.service";

import {
  packageQuerySchema,
  travelTypeSchema,
} from "../validation/package.validation";

import {
  AppError,
} from "../utils/AppError";

export function getPackagesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed =
      packageQuerySchema.safeParse(
        req.query
      );

    if (!parsed.success) {
      const message =
        parsed.error.issues
          .map(
            (issue) =>
              `${issue.path.join(".")}: ${issue.message}`
          )
          .join(", ");

      throw new AppError(
        message,
        400
      );
    }

    const result = getAllPackages(
      parsed.data
    );

    res.status(200).json({
      success: true,

      count: result.data.length,

      ...result,
    });
  } catch (error) {
    next(error);
  }
}

export function getPackageController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const result =
      getPackageById(req.params.id);

    res.status(200).json({
      success: true,

      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export function getQuoteController(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const schema = z.strictObject({
      travelType:
        travelTypeSchema.default("Solo"),
    });

    const parsed = schema.safeParse(
      req.query
    );

    if (!parsed.success) {
      throw new AppError(
        "Invalid travel type",
        400
      );
    }

    const quote = getPackageQuote(
      req.params.id,
      parsed.data.travelType
    );

    res.status(200).json({
      success: true,

      data: quote,
    });
  } catch (error) {
    next(error);
  }
}