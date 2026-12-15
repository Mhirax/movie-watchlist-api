export const validateRequest = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // Every failed check, including object-level ones from .refine()
      const messages = result.error.issues.map((issue) => issue.message);

      return res.status(400).json({ message: messages.join(", ") });
    }

    // Replace the raw body with Zod's parsed output so controllers get the
    // cleaned values (trimmed/lowercased strings, coerced numbers) and no
    // fields that aren't in the schema.
    req.body = result.data;
    next();
  };
};
