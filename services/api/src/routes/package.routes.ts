import { Router } from "express";

import {
  getPackagesController,
  getPackageController,
  getQuoteController,
} from "../controllers/package.controller";

const router = Router();

router.get(
  "/",
  getPackagesController
);

router.get(
  "/:id/quote",
  getQuoteController
);

router.get(
  "/:id",
  getPackageController
);

export default router;