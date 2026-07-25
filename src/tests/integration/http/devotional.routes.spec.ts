import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createDevotionalRouter } from "../../../infrastructure/http/routes/devotional.routes";
import { createServer } from "../../../infrastructure/http/server";
import { InMemoryDevotionalRepository } from "../../fakes/InMemoryDevotionalRepository";

/**
 * Exercises the real Express app from `createServer()` (routing + Zod
 * validation + controller + errorHandler), with the composition root's
 * real TypeORM repository swapped for an in-memory fake. Wiring a live
 * MySQL connection here would make these tests an infrastructure
 * integration test rather than an HTTP one, and would require a running
 * database in CI; the repository interface is already covered against the
 * real TypeORM implementation being a thin adapter with no logic of its own.
 */
describe("POST /api/devotionals", () => {
  let repository: InMemoryDevotionalRepository;
  let app: ReturnType<typeof createServer>;

  beforeEach(() => {
    repository = new InMemoryDevotionalRepository();
    app = createServer({ devotionalRouter: createDevotionalRouter(repository) });
  });

  it("should return 201 with the created resource for a valid payload", async () => {
    const response = await request(app).post("/api/devotionals").send({
      title: "Morning reflection",
      content: "Be still and know.",
      devotionalDate: "2020-01-01",
    });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      title: "Morning reflection",
      content: "Be still and know.",
      devotionalDate: "2020-01-01",
      userId: null,
    });
    expect(response.body.id).toEqual(expect.any(String));
    expect(response.body.createdAt).toEqual(expect.any(String));
    expect(response.body.updatedAt).toEqual(expect.any(String));
    expect(repository.findAll()).toHaveLength(1);
  });

  it("should return 422 with a field-level error when title is missing", async () => {
    const response = await request(app).post("/api/devotionals").send({
      content: "Be still and know.",
      devotionalDate: "2020-01-01",
    });

    expect(response.status).toBe(422);
    expect(response.body.message).toBe("Validation failed");
    expect(response.body.errors).toHaveProperty("title");
    expect(repository.findAll()).toHaveLength(0);
  });

  it("should return 422 with a field-level error when devotionalDate is in the future", async () => {
    const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const response = await request(app).post("/api/devotionals").send({
      title: "Morning reflection",
      content: "Be still and know.",
      devotionalDate: futureDate,
    });

    expect(response.status).toBe(422);
    expect(response.body.errors).toHaveProperty("devotionalDate");
    expect(repository.findAll()).toHaveLength(0);
  });

  it("should return 422 when the payload contains an unknown field", async () => {
    const response = await request(app).post("/api/devotionals").send({
      title: "Morning reflection",
      content: "Be still and know.",
      devotionalDate: "2020-01-01",
      unexpectedField: "nope",
    });

    expect(response.status).toBe(422);
    expect(repository.findAll()).toHaveLength(0);
  });
});
