import { MigrationInterface, QueryRunner, Table } from "typeorm";

/**
 * Creates the `devotionals` table (DEV-001).
 *
 * Deviations from the task spec, both explained in the DEV-001 report:
 * - `id`/`user_id` are `varchar(36)` rather than a native `uuid` type:
 *   this project's database is MySQL (see docker-compose.yml), which has
 *   no native UUID column type; ids are generated in the domain layer via
 *   node:crypto randomUUID() and stored as 36-char strings.
 * - `user_id` has no FK constraint to `users.id`. This project has no
 *   `users` table/migration yet, and `user_id` is nullable per the task's
 *   Business Rules (to support future AI-generated devotionals), so adding
 *   a hard FK now would break this migration. Add the FK in a follow-up
 *   migration once a `users` table exists.
 */
export class CreateDevotionalsTable1785004970249 implements MigrationInterface {
  name = "CreateDevotionalsTable1785004970249";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "devotionals",
        columns: [
          {
            name: "id",
            type: "varchar",
            length: "36",
            isPrimary: true,
          },
          {
            name: "user_id",
            type: "varchar",
            length: "36",
            isNullable: true,
            comment:
              "Intended FK -> users.id. No constraint yet: the users table does not exist in this project.",
          },
          {
            name: "title",
            type: "varchar",
            length: "255",
            isNullable: false,
          },
          {
            name: "content",
            type: "longtext",
            isNullable: false,
          },
          {
            name: "devotional_date",
            type: "date",
            isNullable: false,
          },
          {
            name: "created_at",
            type: "timestamp",
            isNullable: false,
            default: "CURRENT_TIMESTAMP",
          },
          {
            name: "updated_at",
            type: "timestamp",
            isNullable: false,
            default: "CURRENT_TIMESTAMP",
          },
        ],
      }),
      true
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("devotionals");
  }
}
