import { Router } from "express";

import {
  getPackagesController,
  getPackageController,
} from "../controllers/package.controller";

const router = Router();

router.get(
  "/",
  getPackagesController
);

router.get(
  "/:id",
  getPackageController
);

export default router;