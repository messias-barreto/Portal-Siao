import { AppDataSource } from "./infrastructure/database/data-source";
import { env } from "./infrastructure/config/env";
import { createServer } from "./infrastructure/http/server";

async function bootstrap(): Promise<void> {
  await AppDataSource.initialize();

  const app = createServer();

  app.listen(env.port, () => {
    console.log(`Portal SIAO API running on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start Portal SIAO API", error);
  process.exit(1);
});
