import type {
  Request,
  Response,
  NextFunction,
} from "express";

import {
  AppError,
} from "../utils/AppError";

export function notFound(
  req: Request,
  res: Response,
  next: NextFunction
) {
  next(
    new AppError(
      "Requested endpoint not found",
      404
    )
  );
}

export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      success: false,

      message: error.message,
    });

    return;
  }

  console.error(
    "Unhandled backend error:",
    error
  );

  res.status(500).json({
    success: false,

    message: "Internal server error",
  });
}