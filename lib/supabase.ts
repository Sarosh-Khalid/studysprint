import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function requireEnv(name: "SUPABASE_URL" | "SUPABASE_SECRET_KEY"): string {
  const value = process.env[name];
  if (!value) {
    // Name the variable only; never include its value.
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

let client: SupabaseClient | undefined;

/** Server-only Supabase client using the secret key. */
export function getSupabase(): SupabaseClient {
  client ??= createClient(
    requireEnv("SUPABASE_URL"),
    requireEnv("SUPABASE_SECRET_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  return client;
}
