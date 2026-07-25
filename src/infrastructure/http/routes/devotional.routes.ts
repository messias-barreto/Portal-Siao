import { Router } from "express";
import { CreateDevotionalUseCase } from "../../../application/use-cases/CreateDevotionalUseCase";
import { DevotionalRepository } from "../../../domain/repositories/DevotionalRepository";
import { TypeOrmDevotionalRepository } from "../../database/repositories/TypeOrmDevotionalRepository";
import { DevotionalController } from "../controllers/DevotionalController";

/**
 * Builds the devotionals router against a given repository. Exposed as a
 * factory (rather than only the pre-wired `devotionalRouter` below) so
 * integration tests can swap the real TypeORM repository for an in-memory
 * fake at this composition-root boundary, without touching production
 * wiring.
 */
export function createDevotionalRouter(devotionalRepository: DevotionalRepository): Router {
  const router = Router();
  const createDevotionalUseCase = new CreateDevotionalUseCase(devotionalRepository);
  const devotionalController = new DevotionalController(createDevotionalUseCase);

  router.post("/api/devotionals", (req, res, next) =>
    devotionalController.create(req, res, next)
  );

  return router;
}

export const devotionalRouter = createDevotionalRouter(new TypeOrmDevotionalRepository());
