import { EntitySchema } from "typeorm";

/**
 * Persistence-only shape of a devotional row. Kept separate from the
 * domain `Devotional` entity so the Domain layer never depends on TypeORM.
 */
export interface DevotionalOrmEntity {
  id: string;
  userId: string | null;
  title: string;
  content: string;
  devotionalDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export const DevotionalSchema = new EntitySchema<DevotionalOrmEntity>({
  name: "Devotional",
  tableName: "devotionals",
  columns: {
    // MySQL has no native "uuid" column type (unlike Postgres), so ids are
    // stored as varchar(36) and generated in the domain layer via
    // node:crypto randomUUID().
    id: {
      type: "varchar",
      length: "36",
      primary: true,
    },
    userId: {
      name: "user_id",
      type: "varchar",
      length: "36",
      nullable: true,
    },
    title: {
      type: "varchar",
      length: "255",
      nullable: false,
    },
    content: {
      type: "longtext",
      nullable: false,
    },
    devotionalDate: {
      name: "devotional_date",
      type: "date",
      nullable: false,
    },
    createdAt: {
      name: "created_at",
      type: "timestamp",
      nullable: false,
    },
    updatedAt: {
      name: "updated_at",
      type: "timestamp",
      nullable: false,
    },
  },
});
