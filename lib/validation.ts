export type ValidationResult<T = string> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export type CardInput = { front: string; back: string };

const MAX_LENGTH = 200;

/** Trimmed, required text of at most MAX_LENGTH characters. */
function validateText(label: string, input: unknown): ValidationResult {
  const value = typeof input === "string" ? input.trim() : "";
  if (value.length === 0) {
    return { ok: false, error: `${label} is required.` };
  }
  // Count code points, matching Postgres char_length() in the check constraint.
  if (Array.from(value).length > MAX_LENGTH) {
    return {
      ok: false,
      error: `${label} must be ${MAX_LENGTH} characters or fewer.`,
    };
  }
  return { ok: true, value };
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** True for a well-formed UUID string (the shape Postgres `uuid` accepts). */
export function isUuid(id: unknown): id is string {
  return typeof id === "string" && UUID_PATTERN.test(id);
}

export function validateDeckName(name: unknown): ValidationResult {
  return validateText("Deck name", name);
}

export function validateCard(input: unknown): ValidationResult<CardInput> {
  const fields =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {};
  const front = validateText("Front", fields.front);
  if (!front.ok) return front;
  const back = validateText("Back", fields.back);
  if (!back.ok) return back;
  return { ok: true, value: { front: front.value, back: back.value } };
}
