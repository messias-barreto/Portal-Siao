/**
 * Base for application/domain exceptions. Carries a semantic `code` only —
 * never an HTTP status code. Mapping a `code` to a transport-specific
 * status (HTTP, gRPC, ...) is an Infrastructure concern (see errorHandler).
 */
export abstract class AppError extends Error {
  abstract readonly code: string;

  protected constructor(message: string) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
