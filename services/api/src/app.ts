import express from "express";

import cors from "cors";

import helmet from "helmet";

import { env } from "./config/env";

import packageRoutes from "./routes/package.routes";

import {
  notFound,
  errorHandler,
} from "./middleware/error.middleware";

const app = express();

// Security-related HTTP headers.

app.use(helmet());

// Allow configured browser origins.

app.use(
  cors({
    origin: env.corsOrigins,
  })
);

// Parse JSON request bodies.

app.use(
  express.json({
    limit: "1mb",
  })
);

// Health check.

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,

    service: "TripWeave API",

    status: "healthy",

    timestamp: new Date().toISOString(),
  });
});

// Application routes.

app.use(
  "/api/packages",
  packageRoutes
);

// Handle undefined routes.

app.use(notFound);

// Global error handler.

app.use(errorHandler);

export default app;