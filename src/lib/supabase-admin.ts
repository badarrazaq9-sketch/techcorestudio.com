// src/lib/supabase-admin.ts
// Null-safe service-role Supabase client for admin-only server code
// (login rate limiting, login activity logging, admin API routes).
//
// Unlike src/lib/supabase.ts — which throws at import time when the env
// vars are missing — this helper returns null instead, so callers that
// must never break a user-facing flow (login, public signing page) can
// fall back gracefully. The client uses the service key, so it bypasses
// Row Level Security; only ever use it in server-side admin code.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null | undefined;

export function getServiceClient(): SupabaseClient | null {
  if (cachedClient !== undefined) return cachedClient;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    cachedClient = null;
    return null;
  }

  try {
    cachedClient = createClient(url, key);
  } catch {
    cachedClient = null;
  }

  return cachedClient;
}
