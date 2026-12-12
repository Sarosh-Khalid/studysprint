/** Leitner boxes run from 1 (new or missed) to 5 (well known). */
export const MIN_BOX = 1;
export const MAX_BOX = 5;

/** The box a card moves to after an answer: up one (max 5) if correct, else 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

/** The fields sortForStudy orders by. */
export type StudyOrderFields = {
  box: number;
  last_reviewed_at: string | null;
  created_at: string;
};

/** A new array in study order; the input is not changed. */
export function sortForStudy<T extends StudyOrderFields>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      compareReviewed(a.last_reviewed_at, b.last_reviewed_at) ||
      Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}

/**
 * Never-reviewed (null) first, then oldest review. Timestamps are parsed,
 * not compared as strings, because Postgres trims trailing fraction digits.
 */
function compareReviewed(a: string | null, b: string | null): number {
  if (a === null || b === null) return (a === null ? 0 : 1) - (b === null ? 0 : 1);
  return Date.parse(a) - Date.parse(b);
}
