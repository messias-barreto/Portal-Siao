import { Repository } from "typeorm";
import { Devotional } from "../../../domain/entities/Devotional";
import { DevotionalRepository } from "../../../domain/repositories/DevotionalRepository";
import { AppDataSource } from "../data-source";
import { DevotionalOrmEntity, DevotionalSchema } from "../entities/DevotionalSchema";

export class TypeOrmDevotionalRepository implements DevotionalRepository {
  // Resolved lazily (per call) rather than cached in the constructor so this
  // class can be instantiated at module-load time, before
  // `AppDataSource.initialize()` has run during app bootstrap.
  private get ormRepository(): Repository<DevotionalOrmEntity> {
    return AppDataSource.getRepository(DevotionalSchema);
  }

  async create(devotional: Devotional): Promise<Devotional> {
    const saved = await this.ormRepository.save(this.toOrmEntity(devotional));
    return this.toDomainEntity(saved);
  }

  private toOrmEntity(devotional: Devotional): DevotionalOrmEntity {
    return {
      id: devotional.id,
      userId: devotional.userId,
      title: devotional.title,
      content: devotional.content,
      devotionalDate: devotional.devotionalDate,
      createdAt: devotional.createdAt,
      updatedAt: devotional.updatedAt,
    };
  }

  private toDomainEntity(orm: DevotionalOrmEntity): Devotional {
    return Devotional.restore({
      id: orm.id,
      userId: orm.userId,
      title: orm.title,
      content: orm.content,
      devotionalDate: orm.devotionalDate,
      createdAt: orm.createdAt,
      updatedAt: orm.updatedAt,
    });
  }
}
