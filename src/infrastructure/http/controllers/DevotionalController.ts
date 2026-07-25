import { NextFunction, Request, Response } from "express";
import { CreateDevotionalUseCase } from "../../../application/use-cases/CreateDevotionalUseCase";
import { ValidationError } from "../../../shared/errors/ValidationError";
import { createDevotionalSchema } from "../validation/createDevotionalSchema";

/**
 * Orchestration only: parses the request, delegates to the use case, maps
 * the result to an HTTP response. No business logic lives here.
 */
export class DevotionalController {
  constructor(private readonly createDevotionalUseCase: CreateDevotionalUseCase) {}

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const parsed = createDevotionalSchema.safeParse(req.body);

      if (!parsed.success) {
        throw new ValidationError(parsed.error.flatten().fieldErrors);
      }

      const devotional = await this.createDevotionalUseCase.execute({
        userId: null,
        title: parsed.data.title,
        content: parsed.data.content,
        devotionalDate: parsed.data.devotionalDate,
      });

      res.status(201).json({
        id: devotional.id,
        userId: devotional.userId,
        title: devotional.title,
        content: devotional.content,
        devotionalDate: devotional.devotionalDate.toISOString().slice(0, 10),
        createdAt: devotional.createdAt.toISOString(),
        updatedAt: devotional.updatedAt.toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
}
