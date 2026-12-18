import { describe, expect, it } from "vitest";
import { computeNeedLedger, createNeedSchema, sortBoardNeeds } from "@/lib/needs";
import { canEditNeedQuantity, createOrgSchema } from "@/lib/organizations";

describe("S1 unit behaviors (B-04, B-10, B-11, B-13, B-14)", () => {
  it("B-04: rejects missing org fields and invalid phone/email", () => {
    const bad = createOrgSchema.safeParse({
      name: "A",
      city: "",
      address: "",
      phone: "abc",
      email: "not-an-email",
      lat: 31.5,
      lng: 74.3,
      accepted_categories: [],
    });
    expect(bad.success).toBe(false);
  });

  it("B-10: validates need creation bounds and future deadline", () => {
    const future = new Date(Date.now() + 86_400_000 * 3).toISOString();
    expect(
      createNeedSchema.safeParse({
        category: "bedding",
        item_name: "Winter blankets",
        quantity_needed: 50,
        deadline: future,
        min_condition: "fair",
      }).success
    ).toBe(true);

    expect(
      createNeedSchema.safeParse({
        category: "bedding",
        item_name: "Winter blankets",
        quantity_needed: 0,
        deadline: future,
      }).success
    ).toBe(false);

    expect(
      createNeedSchema.safeParse({
        category: "bedding",
        item_name: "Winter blankets",
        quantity_needed: 10,
        deadline: new Date(Date.now() - 3600_000).toISOString(),
      }).success
    ).toBe(false);
  });

  it("B-11: refuses lowering quantity below received + promised", () => {
    const res = canEditNeedQuantity({
      quantity_received: 5,
      quantity_pledged: 10,
      next_quantity: 14,
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.minimum).toBe(15);
    }
    expect(
      canEditNeedQuantity({
        quantity_received: 5,
        quantity_pledged: 10,
        next_quantity: 15,
      }).ok
    ).toBe(true);
  });

  it("B-13: hides expired needs and puts fully pledged needs after open needs", () => {
    const now = new Date("2026-12-18T12:00:00Z");
    const sorted = sortBoardNeeds(
      [
        {
          id: "expired",
          quantity_needed: 10,
          quantity_pledged: 0,
          quantity_received: 0,
          deadline: "2026-12-17T12:00:00Z",
        },
        {
          id: "full",
          quantity_needed: 10,
          quantity_pledged: 10,
          quantity_received: 0,
          deadline: "2026-12-19T12:00:00Z",
        },
        {
          id: "open",
          quantity_needed: 10,
          quantity_pledged: 2,
          quantity_received: 3,
          deadline: "2026-12-20T12:00:00Z",
        },
      ],
      now
    );

    expect(sorted.map((n) => n.id)).toEqual(["open", "full"]);
  });

  it("B-14: computes three-figure ledger and segment percentages", () => {
    const ledger = computeNeedLedger({
      quantity_needed: 50,
      quantity_pledged: 20,
      quantity_received: 12,
      deadline: "2026-12-25T12:00:00Z",
      now: new Date("2026-12-18T12:00:00Z"),
    });
    expect(ledger.received).toBe(12);
    expect(ledger.promised).toBe(20);
    expect(ledger.remaining).toBe(18);
    expect(ledger.receivedPct).toBe(24);
    expect(ledger.promisedPct).toBe(40);
    expect(ledger.remainingPct).toBe(36);
    expect(ledger.isFullyPledged).toBe(false);
    expect(ledger.isExpired).toBe(false);
  });
});

