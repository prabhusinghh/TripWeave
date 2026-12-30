import type {
  Request,
  Response,
  NextFunction,
} from "express";

import {
  getAllPackages,
  getPackageById,
} from "../services/package.service";

export function getPackagesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const packages = getAllPackages();

    res.status(200).json({
      success: true,

      count: packages.length,

      data: packages,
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
    const packageId = req.params.id;

    const result =
      getPackageById(packageId);

    res.status(200).json({
      success: true,

      data: result,
    });
  } catch (error) {
    next(error);
  }
}