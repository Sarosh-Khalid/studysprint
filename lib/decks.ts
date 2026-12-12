import "server-only";
import { getSupabase } from "./supabase";
import { isUuid } from "./validation";

export type Deck = { id: string; name: string; created_at: string };

const DECK_COLUMNS = "id, name, created_at";

/** All decks, newest first. */
export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select(DECK_COLUMNS)
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Failed to load decks: ${error.message}`);
  return data;
}

/** The deck with this id, or null if the id is malformed or unknown. */
export async function getDeck(id: string): Promise<Deck | null> {
  if (!isUuid(id)) return null;
  const { data, error } = await getSupabase()
    .from("decks")
    .select(DECK_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Failed to load deck: ${error.message}`);
  return data;
}
