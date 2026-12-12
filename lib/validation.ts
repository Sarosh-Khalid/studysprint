export type ValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

const MAX_LENGTH = 200;

export function validateDeckName(name: unknown): ValidationResult {
  const value = typeof name === "string" ? name.trim() : "";
  if (value.length === 0) {
    return { ok: false, error: "Deck name is required." };
  }
  // Count code points, matching Postgres char_length() in the check constraint.
  if (Array.from(value).length > MAX_LENGTH) {
    return {
      ok: false,
      error: `Deck name must be ${MAX_LENGTH} characters or fewer.`,
    };
  }
  return { ok: true, value };
}
