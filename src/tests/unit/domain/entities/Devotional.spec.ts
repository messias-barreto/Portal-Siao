import { describe, expect, it } from "vitest";
import { Devotional, MAX_TITLE_LENGTH } from "../../../../domain/entities/Devotional";
import { InvalidDevotionalError } from "../../../../domain/exceptions/InvalidDevotionalError";

describe("Devotional", () => {
  const validInput = {
    title: "Morning reflection",
    content: "Be still and know.",
    devotionalDate: new Date("2020-01-01T00:00:00.000Z"),
  };

  describe("create", () => {
    it("should create a devotional with a generated id and timestamps for valid input", () => {
      const devotional = Devotional.create(validInput);

      expect(devotional.id.length).toBeGreaterThan(0);
      expect(devotional.title).toBe(validInput.title);
      expect(devotional.content).toBe(validInput.content);
      expect(devotional.devotionalDate).toEqual(validInput.devotionalDate);
      expect(devotional.userId).toBeNull();
      expect(devotional.createdAt).toBeInstanceOf(Date);
      expect(devotional.updatedAt).toBeInstanceOf(Date);
    });

    it("should accept an explicit userId", () => {
      const devotional = Devotional.create({ ...validInput, userId: "user-1" });

      expect(devotional.userId).toBe("user-1");
    });

    it("should throw InvalidDevotionalError when title is empty", () => {
      expect(() => Devotional.create({ ...validInput, title: "" })).toThrow(InvalidDevotionalError);
    });

    it("should throw InvalidDevotionalError when title is only whitespace", () => {
      expect(() => Devotional.create({ ...validInput, title: "   " })).toThrow(InvalidDevotionalError);
    });

    it("should throw InvalidDevotionalError when title exceeds the max length", () => {
      const tooLongTitle = "a".repeat(MAX_TITLE_LENGTH + 1);

      expect(() => Devotional.create({ ...validInput, title: tooLongTitle })).toThrow(
        InvalidDevotionalError
      );
    });

    it("should accept a title exactly at the max length", () => {
      const maxLengthTitle = "a".repeat(MAX_TITLE_LENGTH);

      expect(() => Devotional.create({ ...validInput, title: maxLengthTitle })).not.toThrow();
    });

    it("should throw InvalidDevotionalError when content is empty", () => {
      expect(() => Devotional.create({ ...validInput, content: "" })).toThrow(InvalidDevotionalError);
    });

    it("should throw InvalidDevotionalError when devotionalDate is in the future", () => {
      const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000);

      expect(() => Devotional.create({ ...validInput, devotionalDate: futureDate })).toThrow(
        InvalidDevotionalError
      );
    });

    it("should accept a devotionalDate equal to now", () => {
      const now = new Date();

      expect(() => Devotional.create({ ...validInput, devotionalDate: now })).not.toThrow();
    });
  });

  describe("restore", () => {
    it("should rebuild a devotional from persisted data without re-validating", () => {
      const props = {
        id: "existing-id",
        userId: "user-1",
        title: "Restored title",
        content: "Restored content",
        devotionalDate: new Date("2020-01-01T00:00:00.000Z"),
        createdAt: new Date("2020-01-01T00:00:00.000Z"),
        updatedAt: new Date("2020-01-02T00:00:00.000Z"),
      };

      const devotional = Devotional.restore(props);

      expect(devotional.id).toBe(props.id);
      expect(devotional.userId).toBe(props.userId);
      expect(devotional.title).toBe(props.title);
      expect(devotional.content).toBe(props.content);
      expect(devotional.devotionalDate).toEqual(props.devotionalDate);
      expect(devotional.createdAt).toEqual(props.createdAt);
      expect(devotional.updatedAt).toEqual(props.updatedAt);
    });
  });
});
