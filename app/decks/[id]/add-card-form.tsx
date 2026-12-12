"use client";

import { useActionState } from "react";
import { addCard, type FormState } from "../../actions";

const initialState: FormState = { error: null };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCard.bind(null, deckId),
    initialState,
  );
  const invalid = state.error ? true : undefined;

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <h2 className="text-sm font-medium">New card</h2>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="card-front">Front</label>
        <input
          id="card-front"
          name="front"
          type="text"
          placeholder="Front, e.g. hola"
          aria-invalid={invalid}
          aria-describedby="card-error"
          className="flex-1 rounded border border-gray-300 px-3 py-2"
        />
        <label className="sr-only" htmlFor="card-back">Back</label>
        <input
          id="card-back"
          name="back"
          type="text"
          placeholder="Back, e.g. hello"
          aria-invalid={invalid}
          aria-describedby="card-error"
          className="flex-1 rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pending ? "Adding…" : "Add card"}
        </button>
      </div>
      <p id="card-error" aria-live="polite" className="text-sm text-red-600">
        {state.error}
      </p>
    </form>
  );
}
