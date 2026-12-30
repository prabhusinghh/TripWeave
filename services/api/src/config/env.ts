import "dotenv/config";

const port = Number(
  process.env.PORT ?? 4000
);

if (
  !Number.isInteger(port) ||
  port < 1 ||
  port > 65535
) {
  throw new Error("Invalid server port");
}

export const env = {
  port,

  host:
    process.env.HOST ?? "0.0.0.0",

  nodeEnv:
    process.env.NODE_ENV ?? "development",

  corsOrigins:
    (
      process.env.CORS_ORIGINS ??
      "http://localhost:5173,http://localhost:8081"
    )
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
};