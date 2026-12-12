"use server";

import { revalidatePath } from "next/cache";
import { getSupabase } from "@/lib/supabase";
import { validateDeckName } from "@/lib/validation";

export type CreateDeckState = { error: string | null };

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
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
