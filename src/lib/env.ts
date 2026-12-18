type EnvMap = Record<string, string | undefined>;

export function getSupabaseUrl(source: EnvMap = process.env): string {
  const value = source.NEXT_PUBLIC_SUPABASE_URL;
  if (!value) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  }
  return value;
}

export function getSupabaseAnonKey(source: EnvMap = process.env): string {
  const value =
    source.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    source.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!value) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (or NEXT_PUBLIC_SUPABASE_ANON_KEY)"
    );
  }
  return value;
}

export function getSupabaseServiceKey(source: EnvMap = process.env): string {
  const value =
    source.SUPABASE_SERVICE_ROLE_KEY ?? source.SUPABASE_SECRET_KEY;
  if (!value) {
    throw new Error(
      "Missing SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY)"
    );
  }
  return value;
}

export function getPublicEnv(source: EnvMap = process.env) {
  return {
    supabaseUrl: source.NEXT_PUBLIC_SUPABASE_URL ?? "",
    supabaseAnonKey:
      source.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
      source.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
      "",
    clerkPublishableKey: source.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "",
  };
}

