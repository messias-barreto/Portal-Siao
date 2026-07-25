import { AppError } from "./AppError";

/**
 * Request validation failure (HTTP boundary). Carries the field-level
 * error map so `errorHandler` can render the structured 422 response
 * required by API_STANDARD.md, without controllers building it themselves.
 */
export class ValidationError extends AppError {
  readonly code = "VALIDATION_ERROR";

  constructor(
    public readonly errors: Record<string, string[] | undefined>,
    message = "Validation failed"
  ) {
    super(message);
  }
}
