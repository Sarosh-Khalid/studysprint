import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    expect(validateDeckName("")).toEqual({
      ok: false,
      error: "Deck name is required.",
    });
  });

  it("rejects a whitespace-only name", () => {
    expect(validateDeckName("   \t\n ")).toEqual({
      ok: false,
      error: "Deck name is required.",
    });
  });

  it.each([null, undefined, 42, { name: "x" }])(
    "rejects a non-string value (%o)",
    (input) => {
      expect(validateDeckName(input)).toEqual({
        ok: false,
        error: "Deck name is required.",
      });
    },
  );

  it("rejects a 201-character name", () => {
    expect(validateDeckName("a".repeat(201))).toEqual({
      ok: false,
      error: "Deck name must be 200 characters or fewer.",
    });
  });

  it("accepts a name of exactly 200 characters", () => {
    const name = "a".repeat(200);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("counts characters, not UTF-16 units, like Postgres char_length", () => {
    const name = "🦊".repeat(200);
    expect(validateDeckName(name)).toEqual({ ok: true, value: name });
  });

  it("measures length after trimming", () => {
    const name = "a".repeat(200);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, value: name });
  });

  it("accepts a name and trims surrounding whitespace", () => {
    expect(validateDeckName("  Spanish verbs \n")).toEqual({
      ok: true,
      value: "Spanish verbs",
    });
  });
});
