import { randomUUID } from "node:crypto";
import { InvalidDevotionalError } from "../exceptions/InvalidDevotionalError";

export const MAX_TITLE_LENGTH = 255;

export interface DevotionalProps {
  id: string;
  userId: string | null;
  title: string;
  content: string;
  devotionalDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDevotionalProps {
  userId?: string | null;
  title: string;
  content: string;
  devotionalDate: Date;
}

/**
 * Rich domain entity for a devotional (a short daily reflection).
 *
 * Protects its own invariants: `title`/`content` must not be empty and
 * `devotionalDate` must not be a future date. `userId` is nullable because
 * this project has no authentication system yet and future AI-generated
 * devotionals may have no owning user (see DEV-001 Business Rules).
 */
export class Devotional {
  private constructor(private readonly props: DevotionalProps) {}

  static create(input: CreateDevotionalProps): Devotional {
    const now = new Date();

    return new Devotional({
      id: randomUUID(),
      userId: input.userId ?? null,
      title: Devotional.assertValidTitle(input.title),
      content: Devotional.assertValidContent(input.content),
      devotionalDate: Devotional.assertNotFutureDate(input.devotionalDate),
      createdAt: now,
      updatedAt: now,
    });
  }

  /** Rebuilds a `Devotional` from data already known to be valid (e.g. persistence). */
  static restore(props: DevotionalProps): Devotional {
    return new Devotional(props);
  }

  private static assertValidTitle(title: string): string {
    const trimmed = title?.trim();

    if (!trimmed) {
      throw new InvalidDevotionalError("title must not be empty");
    }

    if (trimmed.length > MAX_TITLE_LENGTH) {
      throw new InvalidDevotionalError(
        `title must not exceed ${MAX_TITLE_LENGTH} characters`
      );
    }

    return trimmed;
  }

  private static assertValidContent(content: string): string {
    const trimmed = content?.trim();

    if (!trimmed) {
      throw new InvalidDevotionalError("content must not be empty");
    }

    return trimmed;
  }

  private static assertNotFutureDate(devotionalDate: Date): Date {
    if (!(devotionalDate instanceof Date) || Number.isNaN(devotionalDate.getTime())) {
      throw new InvalidDevotionalError("devotionalDate must be a valid date");
    }

    if (devotionalDate.getTime() > Date.now()) {
      throw new InvalidDevotionalError("devotionalDate cannot be in the future");
    }

    return devotionalDate;
  }

  get id(): string {
    return this.props.id;
  }

  get userId(): string | null {
    return this.props.userId;
  }

  get title(): string {
    return this.props.title;
  }

  get content(): string {
    return this.props.content;
  }

  get devotionalDate(): Date {
    return this.props.devotionalDate;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}
