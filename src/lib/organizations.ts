import { z } from "zod";
import { ITEM_CATEGORIES } from "@/lib/needs";

export const createOrgSchema = z.object({
  name: z.string().trim().min(2, "Enter the organization name.").max(80, "Keep the name under 80 characters."),
  city: z.string().trim().min(1, "Enter the city.").max(80),
  address: z.string().trim().min(3, "Enter a drop-off address.").max(300),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(25)
    .regex(/^[+0-9()\-\s]+$/, "Enter a valid phone number."),
  email: z.string().trim().email("Enter a valid email address."),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  accepted_categories: z.array(z.enum(ITEM_CATEGORIES)).min(1, "Select at least one category."),
});

export type CreateOrgInput = z.infer<typeof createOrgSchema>;

export function canEditNeedQuantity(input: {
  quantity_received: number;
  quantity_pledged: number;
  next_quantity: number;
}): { ok: true } | { ok: false; minimum: number; message: string } {
  const minimum = input.quantity_received + input.quantity_pledged;
  if (input.next_quantity < minimum) {
    return {
      ok: false,
      minimum,
      message: `Quantity cannot be lower than ${minimum} (received + promised).`,
    };
  }
  if (input.next_quantity > 10000) {
    return {
      ok: false,
      minimum,
      message: "Quantity cannot exceed 10,000.",
    };
  }
  return { ok: true };
}

