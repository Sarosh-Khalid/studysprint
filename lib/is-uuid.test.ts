import { describe, expect, it } from "vitest";
import { isUuid } from "./validation";

describe("isUuid", () => {
  it.each([
    "3f2b8c1e-9d4a-4b7e-8c2f-1a2b3c4d5e6f",
    "3F2B8C1E-9D4A-4B7E-8C2F-1A2B3C4D5E6F",
  ])("accepts a UUID (%s)", (id) => {
    expect(isUuid(id)).toBe(true);
  });

  it.each([
    "",
    "abc",
    "123",
    "3f2b8c1e9d4a4b7e8c2f1a2b3c4d5e6f",
    "3f2b8c1e-9d4a-4b7e-8c2f-1a2b3c4d5e6",
    " 3f2b8c1e-9d4a-4b7e-8c2f-1a2b3c4d5e6f",
    "3f2b8c1e-9d4a-4b7e-8c2f-1a2b3c4d5e6g",
    null,
    undefined,
    42,
  ])("rejects a malformed id (%o)", (id) => {
    expect(isUuid(id)).toBe(false);
  });
});
