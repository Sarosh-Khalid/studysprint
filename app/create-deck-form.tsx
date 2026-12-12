"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { error: null };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="text-sm font-medium">
        New deck
      </label>
      <div className="flex gap-2">
        <input
          id="deck-name"
          name="name"
          type="text"
          placeholder="e.g. Spanish verbs"
          aria-invalid={state.error ? true : undefined}
          aria-describedby="deck-name-error"
          className="flex-1 rounded border border-gray-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pending ? "Creating…" : "Create"}
        </button>
      </div>
      <p id="deck-name-error" aria-live="polite" className="text-sm text-red-600">
        {state.error}
      </p>
    </form>
  );
}
