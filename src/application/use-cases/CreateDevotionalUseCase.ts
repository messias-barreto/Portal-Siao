import { Devotional } from "../../domain/entities/Devotional";
import { DevotionalRepository } from "../../domain/repositories/DevotionalRepository";
import { CreateDevotionalDTO } from "../dto/CreateDevotionalDTO";

/**
 * Creates a devotional.
 *
 * `userId` is optional/nullable: enforcing "user must be authenticated"
 * (DEV-001 Business Rules) is out of scope until an auth system exists in
 * this project. Once it does, the caller (controller) should resolve
 * `userId` from the authenticated request instead of trusting client input.
 */
export class CreateDevotionalUseCase {
  constructor(private readonly devotionalRepository: DevotionalRepository) {}

  async execute(input: CreateDevotionalDTO): Promise<Devotional> {
    const devotional = Devotional.create({
      userId: input.userId ?? null,
      title: input.title,
      content: input.content,
      devotionalDate: input.devotionalDate,
    });

    return this.devotionalRepository.create(devotional);
  }
}
