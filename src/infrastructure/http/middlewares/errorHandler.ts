import { NextFunction, Request, Response } from "express";
import { AppError } from "../../../shared/errors/AppError";
import { ValidationError } from "../../../shared/errors/ValidationError";

/**
 * Single error-handling middleware (API_STANDARD.md): translates the
 * Domain/Application's semantic `AppError.code` into an HTTP status here,
 * in Infrastructure — the Domain itself never knows about HTTP status codes.
 */
const HTTP_STATUS_BY_ERROR_CODE: Record<string, number> = {
  VALIDATION_ERROR: 422,
  DEVOTIONAL_INVALID: 422,
};

const DEFAULT_APP_ERROR_STATUS_CODE = 400;

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (error instanceof AppError) {
    const statusCode = HTTP_STATUS_BY_ERROR_CODE[error.code] ?? DEFAULT_APP_ERROR_STATUS_CODE;
    const body: { message: string; errors?: Record<string, string[] | undefined> } = {
      message: error.message,
    };

    if (error instanceof ValidationError) {
      body.errors = error.errors;
    }

    res.status(statusCode).json(body);
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Internal server error" });
}
