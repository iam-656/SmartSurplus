import { Webhook } from "svix";

export interface ClerkWebhookEvent {
  type: string;
  data: {
    id: string;
    first_name?: string | null;
    last_name?: string | null;
    username?: string | null;
    public_metadata?: Record<string, unknown>;
  };
}

export type VerifyResult =
  | { ok: true; eventId: string; event: ClerkWebhookEvent }
  | { ok: false; status: 400 | 401; code: string; message: string };

export function verifyWebhookSignature(
  rawBody: string,
  headers: Record<string, string | null | undefined>,
  secret: string
): VerifyResult {
  const svixId = headers["svix-id"];
  const svixTimestamp = headers["svix-timestamp"];
  const svixSignature = headers["svix-signature"];

  if (!svixId || !svixTimestamp || !svixSignature) {
    return {
      ok: false,
      status: 401,
      code: "MISSING_SVIX_HEADERS",
      message: "Missing required webhook signature headers.",
    };
  }

  try {
    const wh = new Webhook(secret);
    const verified = wh.verify(rawBody, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    }) as ClerkWebhookEvent;

    if (!verified || typeof verified.type !== "string" || !verified.data?.id) {
      return {
        ok: false,
        status: 400,
        code: "MALFORMED_EVENT",
        message: "Webhook payload is malformed.",
      };
    }

    return { ok: true, eventId: svixId, event: verified };
  } catch {
    return {
      ok: false,
      status: 401,
      code: "INVALID_SIGNATURE",
      message: "Webhook signature verification failed.",
    };
  }
}

