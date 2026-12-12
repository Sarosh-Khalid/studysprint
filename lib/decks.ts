import "server-only";
import { getSupabase } from "./supabase";

export type Deck = { id: string; name: string; created_at: string };

/** All decks, newest first. */
export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Failed to load decks: ${error.message}`);
  return data;
}
