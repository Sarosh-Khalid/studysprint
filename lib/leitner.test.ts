import { describe, expect, it } from "vitest";
import { nextBox, sortForStudy } from "./leitner";

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves box %i up to %i on a correct answer", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it("keeps box 5 at 5 on a correct answer", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("sends box %i back to 1 on a wrong answer", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

type TestCard = {
  id: string;
  box: number;
  last_reviewed_at: string | null;
  created_at: string;
};

function card(
  id: string,
  box: number,
  last_reviewed_at: string | null = null,
  created_at = "2026-01-01T00:00:00+00:00",
): TestCard {
  return { id, box, last_reviewed_at, created_at };
}

const ids = (cards: TestCard[]) => cards.map((c) => c.id);

describe("sortForStudy", () => {
  it("puts lower boxes first", () => {
    const cards = [card("b3", 3), card("b1", 1), card("b5", 5), card("b2", 2)];
    expect(ids(sortForStudy(cards))).toEqual(["b1", "b2", "b3", "b5"]);
  });

  it("within a box, puts never-reviewed first, then oldest review", () => {
    const cards = [
      card("recent", 2, "2026-03-01T12:00:00.5+00:00"),
      card("never", 2, null),
      card("oldest", 2, "2026-03-01T12:00:00+00:00"),
      card("box1", 1, "2026-06-01T00:00:00+00:00"),
    ];
    expect(ids(sortForStudy(cards))).toEqual([
      "box1",
      "never",
      "oldest",
      "recent",
    ]);
  });

  it("breaks ties by oldest created_at", () => {
    const reviewed = "2026-03-01T12:00:00+00:00";
    const cards = [
      card("never-new", 1, null, "2026-02-02T00:00:00+00:00"),
      card("seen-new", 1, reviewed, "2026-02-02T00:00:00+00:00"),
      card("never-old", 1, null, "2026-02-01T00:00:00+00:00"),
      card("seen-old", 1, reviewed, "2026-02-01T00:00:00.25+00:00"),
    ];
    expect(ids(sortForStudy(cards))).toEqual([
      "never-old",
      "never-new",
      "seen-old",
      "seen-new",
    ]);
  });

  it("returns a new array and leaves the input unchanged", () => {
    const cards = [card("b2", 2), card("b1", 1)];
    const before = structuredClone(cards);
    const sorted = sortForStudy(cards);
    expect(sorted).not.toBe(cards);
    expect(cards).toEqual(before);
  });

  it("returns an empty array for no cards", () => {
    expect(sortForStudy([])).toEqual([]);
  });
});
