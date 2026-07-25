import { z } from "zod";
import { MAX_TITLE_LENGTH } from "../../../domain/entities/Devotional";

export const createDevotionalSchema = z
  .object({
    title: z
      .string({
        required_error: "title is required",
        invalid_type_error: "title must be a string",
      })
      .trim()
      .min(1, "title is required")
      .max(MAX_TITLE_LENGTH, `title must not exceed ${MAX_TITLE_LENGTH} characters`),
    content: z
      .string({
        required_error: "content is required",
        invalid_type_error: "content must be a string",
      })
      .trim()
      .min(1, "content is required"),
    devotionalDate: z.coerce
      .date({
        required_error: "devotionalDate is required",
        invalid_type_error: "devotionalDate must be a valid date",
      })
      .refine((date) => date.getTime() <= Date.now(), {
        message: "devotionalDate cannot be in the future",
      }),
  })
  .strict();

export type CreateDevotionalInput = z.infer<typeof createDevotionalSchema>;
