import { z } from "zod";

export const ITEM_CATEGORIES = ["clothing", "bedding", "food", "other"] as const;
export const ITEM_CONDITIONS = ["worn", "fair", "good", "new"] as const;

export type ItemCategory = (typeof ITEM_CATEGORIES)[number];
export type ItemCondition = (typeof ITEM_CONDITIONS)[number];

export const createNeedSchema = z.object({
  category: z.enum(ITEM_CATEGORIES),
  item_name: z.string().trim().min(1, "Enter an item name.").max(80, "Keep the item name under 80 characters."),
  quantity_needed: z.coerce
    .number()
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1.")
    .max(10000, "Quantity cannot exceed 10,000."),
  deadline: z.string().refine((val) => {
    const d = new Date(val);
    return !Number.isNaN(d.getTime()) && d.getTime() > Date.now();
  }, "Deadline must be in the future."),
  min_condition: z.enum(ITEM_CONDITIONS).default("worn"),
  condition_rules: z.string().max(500, "Keep rules under 500 characters.").optional().default(""),
  dropoff_details: z.string().max(500, "Keep drop-off details under 500 characters.").optional().default(""),
});

export type CreateNeedInput = z.infer<typeof createNeedSchema>;

export interface NeedLedger {
  received: number;
  promised: number;
  remaining: number;
  total: number;
  receivedPct: number;
  promisedPct: number;
  remainingPct: number;
  isFullyPledged: boolean;
  isExpired: boolean;
}

export function computeNeedLedger(input: {
  quantity_needed: number;
  quantity_pledged: number;
  quantity_received: number;
  deadline: string | Date;
  now?: Date;
}): NeedLedger {
  const total = Math.max(0, input.quantity_needed);
  const received = Math.max(0, input.quantity_received);
  const promised = Math.max(0, input.quantity_pledged);
  const remaining = Math.max(0, total - received - promised);

  const safeDiv = (n: number) => (total === 0 ? 0 : Math.min(100, (n / total) * 100));
  const now = input.now ?? new Date();
  const deadlineDate = typeof input.deadline === "string" ? new Date(input.deadline) : input.deadline;

  return {
    received,
    promised,
    remaining,
    total,
    receivedPct: safeDiv(received),
    promisedPct: safeDiv(promised),
    remainingPct: safeDiv(remaining),
    isFullyPledged: remaining === 0 && total > 0,
    isExpired: !Number.isNaN(deadlineDate.getTime()) && deadlineDate.getTime() <= now.getTime(),
  };
}

export function formatDeadlineLabel(deadline: string | Date): string {
  const date = typeof deadline === "string" ? new Date(deadline) : deadline;
  if (Number.isNaN(date.getTime())) return "No deadline";
  return `Needed by ${date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  })}`;
}

export function sortBoardNeeds<
  T extends { quantity_needed: number; quantity_pledged: number; quantity_received: number; deadline: string }
>(needs: T[], now: Date = new Date()): T[] {
  return needs
    .filter((n) => {
      const ledger = computeNeedLedger({ ...n, now });
      return !ledger.isExpired;
    })
    .sort((a, b) => {
      const la = computeNeedLedger({ ...a, now });
      const lb = computeNeedLedger({ ...b, now });
      if (la.isFullyPledged !== lb.isFullyPledged) {
        return la.isFullyPledged ? 1 : -1;
      }
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
}

