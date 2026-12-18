import { describe, expect, it } from "vitest";
import { verifyWebhookSignature } from "@/lib/clerk-webhook";
import { Webhook } from "svix";

describe("B-03: Clerk webhook signature verification", () => {
  const secret = "whsec_" + Buffer.from("test-secret-key-for-svix-123456").toString("base64");

  it("B-03: rejects missing svix headers", () => {
    const result = verifyWebhookSignature("{}", {}, secret);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.status).toBe(401);
    }
  });

  it("B-03: rejects invalid signature", () => {
    const result = verifyWebhookSignature(
      JSON.stringify({ type: "user.created", data: { id: "user_1" } }),
      {
        "svix-id": "msg_1",
        "svix-timestamp": String(Math.floor(Date.now() / 1000)),
        "svix-signature": "v1,invalid",
      },
      secret
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.status).toBe(401);
    }
  });

  it("B-03: accepts valid signed payload", () => {
    const wh = new Webhook(secret);
    const body = JSON.stringify({ type: "user.created", data: { id: "user_123" } });
    const msgId = "msg_valid_1";
    const now = new Date();
    const timestamp = String(Math.floor(now.getTime() / 1000));
    const signature = wh.sign(msgId, now, body);

    const result = verifyWebhookSignature(
      body,
      {
        "svix-id": msgId,
        "svix-timestamp": timestamp,
        "svix-signature": signature,
      },
      secret
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.eventId).toBe(msgId);
      expect(result.event.type).toBe("user.created");
    }
  });
});

