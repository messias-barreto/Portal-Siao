import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../config/env";
import { DevotionalSchema } from "./entities/DevotionalSchema";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: env.database.host,
  port: env.database.port,
  username: env.database.user,
  password: env.database.password,
  database: env.database.name,
  entities: [DevotionalSchema],
  migrations: [__dirname + "/migrations/*.{ts,js}"],
  synchronize: false,
});
