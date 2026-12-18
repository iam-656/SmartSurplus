import { NextRequest, NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/clerk-webhook";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

function formatDisplayName(event: {
  first_name?: string | null;
  last_name?: string | null;
  username?: string | null;
}): string {
  const full = [event.first_name, event.last_name].filter(Boolean).join(" ").trim();
  if (full) return full.slice(0, 60);
  if (event.username) return event.username.slice(0, 60);
  return "Community member";
}

export async function POST(req: NextRequest) {
  const secret = process.env.CLERK_WEBHOOK_SIGNING_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: { code: "CONFIG_ERROR", message: "Webhook secret is not configured.", detail: {} } },
      { status: 500 }
    );
  }

  const rawBody = await req.text();
  const verification = verifyWebhookSignature(
    rawBody,
    {
      "svix-id": req.headers.get("svix-id"),
      "svix-timestamp": req.headers.get("svix-timestamp"),
      "svix-signature": req.headers.get("svix-signature"),
    },
    secret
  );

  if (!verification.ok) {
    return NextResponse.json(
      { error: { code: verification.code, message: verification.message, detail: {} } },
      { status: verification.status }
    );
  }

  const { eventId, event } = verification;
  const supabase = createAdminSupabaseClient();

  // Idempotency guard via clerk_events PK
  const { error: eventErr } = await supabase
    .from("clerk_events")
    .insert({ svix_id: eventId });

  if (eventErr) {
    if (eventErr.code === "23505") {
      return NextResponse.json({ ok: true }, { status: 200 });
    }
    return NextResponse.json(
      { error: { code: "DB_ERROR", message: "Could not record event.", detail: {} } },
      { status: 500 }
    );
  }

  if (event.type === "user.created" || event.type === "user.updated") {
    const roleMeta = event.data.public_metadata?.role;
    const role =
      roleMeta === "donor" || roleMeta === "organization" || roleMeta === "admin"
        ? roleMeta
        : null;

    const { error: upsertErr } = await supabase
      .from("profiles")
      .upsert(
        {
          clerk_user_id: event.data.id,
          display_name: formatDisplayName(event.data),
          ...(role ? { role } : {}),
        },
        { onConflict: "clerk_user_id" }
      );

    if (upsertErr) {
      return NextResponse.json(
        { error: { code: "DB_ERROR", message: "Could not sync profile.", detail: {} } },
        { status: 500 }
      );
    }
  } else if (event.type === "user.deleted") {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .eq("clerk_user_id", event.data.id)
      .maybeSingle();

    if (profile?.id) {
      await supabase.rpc("delete_account_data", { p_profile_id: profile.id });
    }
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}

