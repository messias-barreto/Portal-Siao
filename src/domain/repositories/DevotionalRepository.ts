import { Devotional } from "../entities/Devotional";

export interface DevotionalRepository {
  create(devotional: Devotional): Promise<Devotional>;
}
