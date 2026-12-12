import "server-only";
import { getSupabase } from "./supabase";

export type Card = {
  id: string;
  front: string;
  back: string;
  box: number;
  last_reviewed_at: string | null;
  created_at: string;
};

/** A deck's cards, oldest first. */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box, last_reviewed_at, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });
  if (error) throw new Error(`Failed to load cards: ${error.message}`);
  return data;
}
