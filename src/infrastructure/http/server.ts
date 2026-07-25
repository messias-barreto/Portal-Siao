import express, { Router } from "express";
import { errorHandler } from "./middlewares/errorHandler";
import { devotionalRouter as defaultDevotionalRouter } from "./routes/devotional.routes";
import { healthRouter } from "./routes/health.routes";

export interface ServerDependencies {
  /** Overrides the default (real, TypeORM-backed) devotionals router. Used by integration tests. */
  devotionalRouter?: Router;
}

export function createServer(dependencies: ServerDependencies = {}) {
  const app = express();
  const devotionalRouter = dependencies.devotionalRouter ?? defaultDevotionalRouter;

  app.disable("x-powered-by");
  app.use(express.json());

  app.get("/", (_req, res) => {
    res.status(200).json({ message: "Portal SIAO API", status: "online" });
  });

  app.use(healthRouter);
  app.use(devotionalRouter);

  app.use(errorHandler);

  return app;
}
