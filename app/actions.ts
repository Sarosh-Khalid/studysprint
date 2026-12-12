"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { isUuid, validateCard, validateDeckName } from "@/lib/validation";

/** State returned to a form by its server action. */
export type FormState = { error: string | null };

export async function createDeck(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = validateDeckName(formData.get("name"));
  if (!result.ok) return { error: result.error };

  const { error } = await getSupabase()
    .from("decks")
    .insert({ name: result.value });
  if (error) {
    console.error("createDeck failed:", error.message);
    return { error: "Could not create the deck. Please try again." };
  }

  revalidatePath("/");
  return { error: null };
}

export async function deleteDeck(id: string): Promise<void> {
  const { error } = await getSupabase().from("decks").delete().eq("id", id);
  if (error) {
    console.error("deleteDeck failed:", error.message);
    throw new Error("Could not delete the deck.");
  }
  revalidatePath("/");
}


export async function addCard(
  deckId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  if (!isUuid(deckId)) return { error: "This deck does not exist." };
  const result = validateCard({
    front: formData.get("front"),
    back: formData.get("back"),
  });
  if (!result.ok) return { error: result.error };

  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, ...result.value });
  if (error) {
    console.error("addCard failed:", error.message);
    return { error: "Could not add the card. Please try again." };
  }

  revalidatePath(`/decks/${deckId}`);
  return { error: null };
}

export async function deleteCard(id: string): Promise<void> {
  if (!isUuid(id)) throw new Error("Could not delete the card.");
  const { data, error } = await getSupabase()
    .from("cards")
    .delete()
    .eq("id", id)
    .select("deck_id");
  if (error) {
    console.error("deleteCard failed:", error.message);
    throw new Error("Could not delete the card.");
  }
  for (const { deck_id } of data) revalidatePath(`/decks/${deck_id}`);
}
