import { z } from "zod";

const addToWatchlistSchema = z.object({
  movieId: z.string().uuid(),
  status: z
    .enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
      error: () => ({
        message: "Status must be one of: PLANNED, WATCHING, COMPLETED, DROPPED",
      }),
    })
    .optional(),
  rating: z.coerce
    .number()
    .int("Rating must be an integer")
    .min(1, "Rating must be between 1 and 10")
    .max(10, "Rating must be between 1 and 10")
    .optional(),
  notes: z.string().optional(),
});

/**
 * Validation schema for updating a watchlist item
 * All fields are optional, but at least one must be provided.
 * Status is accepted in any case ("watching" -> "WATCHING").
 */
const updateWatchlistSchema = z
  .object({
    status: z
      .string({ error: "Status must be a string" })
      .trim()
      .toUpperCase()
      .pipe(
        z.enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
          error: "Status must be one of: PLANNED, WATCHING, COMPLETED, DROPPED",
        })
      )
      .optional(),
    rating: z.coerce
      .number()
      .int("Rating must be an integer")
      .min(1, "Rating must be between 1 and 10")
      .max(10, "Rating must be between 1 and 10")
      .optional(),
    notes: z.string({ error: "Notes must be a string" }).optional(),
  })
  .refine(
    (data) =>
      data.status !== undefined ||
      data.rating !== undefined ||
      data.notes !== undefined,
    { message: "Provide at least one of: status, rating, notes" }
  );

export { addToWatchlistSchema, updateWatchlistSchema };
