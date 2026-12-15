import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { secrets } from "@/lib/secrets";

export function supabaseConfigured() {
  return Boolean(secrets.supabase.url() && secrets.supabase.anonKey());
}

/** Browser/server anon client when secrets exist; otherwise null (mock auth). */
export function createSupabaseAnon(): SupabaseClient | null {
  const url = secrets.supabase.url();
  const key = secrets.supabase.anonKey();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
