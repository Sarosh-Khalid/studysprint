"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { recordAnswer } from "../../../actions";

export type StudyCard = { id: string; front: string; back: string };

const SAVE_ERROR = "Could not save your answer. Please try again.";

/** One pass through the cards in the given order; each card is shown once. */
export function StudySession({
  cards: initialCards,
  deckHref,
}: {
  cards: StudyCard[];
  deckHref: string;
}) {
  // Freeze the order for the whole session, even if the server re-renders.
  const [cards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [got, setGot] = useState(0);
  const [missed, setMissed] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <p className="text-2xl font-semibold">
          Got {got}, missed {missed}
        </p>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700"
          >
            Study again
          </button>
          <Link
            href={deckHref}
            className="rounded border border-gray-300 px-4 py-2 font-medium hover:bg-gray-50"
          >
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = cards[index];

  function grade(correct: boolean) {
    setError(null);
    startSaving(async () => {
      try {
        const result = await recordAnswer(card.id, correct);
        if (result.error) {
          setError(result.error);
          return;
        }
      } catch {
        setError(SAVE_ERROR);
        return;
      }
      if (correct) setGot((n) => n + 1);
      else setMissed((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-gray-600">
        Card {index + 1} of {cards.length}
      </p>
      <div className="flex flex-col gap-4 rounded border border-gray-200 p-6">
        <p className="text-xl font-medium break-words">{card.front}</p>
        {revealed && (
          <p className="border-t border-gray-200 pt-4 text-lg break-words text-gray-700">
            {card.back}
          </p>
        )}
      </div>
      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="self-start rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Show answer
        </button>
      ) : (
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => grade(true)}
            disabled={isSaving}
            className="rounded bg-green-600 px-4 py-2 font-medium text-white hover:bg-green-700 disabled:opacity-50"
          >
            I got it
          </button>
          <button
            type="button"
            onClick={() => grade(false)}
            disabled={isSaving}
            className="rounded bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >
            I missed it
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}
