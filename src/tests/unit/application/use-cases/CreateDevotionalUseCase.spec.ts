import { describe, expect, it } from "vitest";
import { CreateDevotionalUseCase } from "../../../../application/use-cases/CreateDevotionalUseCase";
import { InvalidDevotionalError } from "../../../../domain/exceptions/InvalidDevotionalError";
import { InMemoryDevotionalRepository } from "../../../fakes/InMemoryDevotionalRepository";

describe("CreateDevotionalUseCase", () => {
  const validInput = {
    title: "Morning reflection",
    content: "Be still and know.",
    devotionalDate: new Date("2020-01-01T00:00:00.000Z"),
  };

  it("should create and persist a devotional for valid input", async () => {
    const repository = new InMemoryDevotionalRepository();
    const useCase = new CreateDevotionalUseCase(repository);

    const devotional = await useCase.execute(validInput);

    expect(devotional.title).toBe(validInput.title);
    expect(devotional.content).toBe(validInput.content);
    expect(devotional.userId).toBeNull();
    expect(repository.findAll()).toHaveLength(1);
    expect(repository.findAll()[0]).toBe(devotional);
  });

  it("should propagate InvalidDevotionalError and persist nothing when title is empty", async () => {
    const repository = new InMemoryDevotionalRepository();
    const useCase = new CreateDevotionalUseCase(repository);

    await expect(useCase.execute({ ...validInput, title: "" })).rejects.toThrow(
      InvalidDevotionalError
    );
    expect(repository.findAll()).toHaveLength(0);
  });

  it("should propagate InvalidDevotionalError when devotionalDate is in the future", async () => {
    const repository = new InMemoryDevotionalRepository();
    const useCase = new CreateDevotionalUseCase(repository);
    const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await expect(
      useCase.execute({ ...validInput, devotionalDate: futureDate })
    ).rejects.toThrow(InvalidDevotionalError);
    expect(repository.findAll()).toHaveLength(0);
  });
});
