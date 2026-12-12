import { describe, expect, it } from "vitest";
import { validateCard } from "./validation";

const sides = [
  { side: "front", label: "Front", other: "back" },
  { side: "back", label: "Back", other: "front" },
] as const;

describe("validateCard", () => {
  it("accepts a valid card and trims both sides", () => {
    expect(validateCard({ front: "  hola \n", back: "\thello  " })).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it.each([null, undefined, "hola", 42])(
    "rejects a non-object input (%o)",
    (input) => {
      expect(validateCard(input)).toEqual({
        ok: false,
        error: "Front is required.",
      });
    },
  );

  describe.each(sides)("$side", ({ side, label, other }) => {
    const card = (value: unknown) => ({ [other]: "ok", [side]: value });

    it("rejects an empty value", () => {
      expect(validateCard(card(""))).toEqual({
        ok: false,
        error: `${label} is required.`,
      });
    });

    it("rejects a whitespace-only value", () => {
      expect(validateCard(card("  \t\n "))).toEqual({
        ok: false,
        error: `${label} is required.`,
      });
    });

    it.each([null, undefined, 42, ["x"]])(
      "rejects a non-string value (%o)",
      (value) => {
        expect(validateCard(card(value))).toEqual({
          ok: false,
          error: `${label} is required.`,
        });
      },
    );

    it("accepts exactly 200 characters", () => {
      const text = "a".repeat(200);
      const result = validateCard(card(text));
      expect(result.ok && result.value[side]).toBe(text);
    });

    it("rejects 201 characters", () => {
      expect(validateCard(card("a".repeat(201)))).toEqual({
        ok: false,
        error: `${label} must be 200 characters or fewer.`,
      });
    });

    it("measures length after trimming", () => {
      const text = "a".repeat(200);
      const result = validateCard(card(`  ${text}  `));
      expect(result.ok && result.value[side]).toBe(text);
    });

    it("counts characters, not UTF-16 units, like Postgres char_length", () => {
      const text = "🦊".repeat(200);
      const result = validateCard(card(text));
      expect(result.ok && result.value[side]).toBe(text);
    });
  });
});
