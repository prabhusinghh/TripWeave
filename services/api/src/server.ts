import app from "./app";

import { env } from "./config/env";

app.listen(
  env.port,
  env.host,
  () => {
    console.log(
      "TripWeave API is running"
    );

    console.log(
      `Environment: ${env.nodeEnv}`
    );

    console.log(
      `Local URL: http://localhost:${env.port}`
    );
  }
);