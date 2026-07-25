import { Devotional } from "../../domain/entities/Devotional";
import { DevotionalRepository } from "../../domain/repositories/DevotionalRepository";

/**
 * In-memory fake for `DevotionalRepository` (TESTING_STANDARD.md: prefer
 * fakes over mocking libraries for repository interfaces). Shared by the
 * use-case unit tests and the route integration tests.
 */
export class InMemoryDevotionalRepository implements DevotionalRepository {
  private readonly devotionals: Devotional[] = [];

  async create(devotional: Devotional): Promise<Devotional> {
    this.devotionals.push(devotional);
    return devotional;
  }

  findAll(): Devotional[] {
    return [...this.devotionals];
  }
}
