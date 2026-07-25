import { AppError } from "../../shared/errors/AppError";

export class InvalidDevotionalError extends AppError {
  readonly code = "DEVOTIONAL_INVALID";

  constructor(message: string) {
    super(message);
  }
}
