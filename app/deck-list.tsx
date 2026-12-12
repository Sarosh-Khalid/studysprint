import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks";
import { deleteDeck } from "./actions";

export async function DeckList() {
  await connection(); // Always read fresh data at request time.
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="text-gray-600">No decks yet — create one above.</p>;
  }

  return (
    <ul className="divide-y divide-gray-200 rounded border border-gray-200">
      {decks.map((deck) => (
        <li key={deck.id} className="flex items-center justify-between gap-4 p-3">
          <Link
            href={`/decks/${deck.id}`}
            className="font-medium text-blue-700 hover:underline"
          >
            {deck.name}
          </Link>
          <form action={deleteDeck.bind(null, deck.id)}>
            <button
              type="submit"
              aria-label={`Delete deck ${deck.name}`}
              className="text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}
