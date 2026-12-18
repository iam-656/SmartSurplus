import { describe, expect, it } from "vitest";
import { getPublicEnv, getSupabaseAnonKey, getSupabaseServiceKey } from "@/lib/env";

describe("B-55: Environment helpers do not expose server secrets", () => {
  it("B-55: public env exposes only NEXT_PUBLIC values", () => {
    const env = getPublicEnv({
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_demo",
      NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: "pk_test_demo",
      SUPABASE_SECRET_KEY: "sb_secret_should_not_leak",
      CLERK_SECRET_KEY: "sk_test_should_not_leak",
    });

    expect(env).toEqual({
      supabaseUrl: "https://example.supabase.co",
      supabaseAnonKey: "sb_publishable_demo",
      clerkPublishableKey: "pk_test_demo",
    });
    expect(Object.keys(env)).not.toContain("SUPABASE_SECRET_KEY");
    expect(Object.keys(env)).not.toContain("CLERK_SECRET_KEY");
  });

  it("B-55: supports both publishable/anon and secret/service_role key aliases", () => {
    expect(
      getSupabaseAnonKey({ NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon_legacy" })
    ).toBe("anon_legacy");
    expect(
      getSupabaseAnonKey({ NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "pub_new" })
    ).toBe("pub_new");
    expect(
      getSupabaseServiceKey({ SUPABASE_SERVICE_ROLE_KEY: "srv_legacy" })
    ).toBe("srv_legacy");
    expect(
      getSupabaseServiceKey({ SUPABASE_SECRET_KEY: "sec_new" })
    ).toBe("sec_new");
  });
});

