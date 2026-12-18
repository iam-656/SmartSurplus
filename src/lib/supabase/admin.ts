import { createClient } from "@supabase/supabase-js";
import { getSupabaseServiceKey, getSupabaseUrl } from "@/lib/env";

/**
 * Server-only admin client using the service-role / secret key.
 * Use ONLY in the Clerk webhook and account deletion routes.
 */
export function createAdminSupabaseClient() {
  return createClient(getSupabaseUrl(), getSupabaseServiceKey(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

