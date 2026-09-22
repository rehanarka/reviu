import { z } from "zod";

import { ADMIN_TOGGLE_STATUSES } from "@/interfaces/card";

const businessNameField = z
  .string({ error: "Business name is required" })
  .trim()
  .min(1, { error: "Business name is required" })
  .max(120, { error: "Business name must be 120 characters or fewer" });

const googleReviewUrlField = z
  .url({ error: "Google review URL must be a valid URL" })
  .max(2048, { error: "Google review URL is too long" })
  .refine((value) => /^https?:\/\//i.test(value), {
    error: "Google review URL must start with http:// or https://",
  });

export const activateCardSchema = z.object({
  cardCode: z
    .string({ error: "Card code is required" })
    .trim()
    .min(1, { error: "Card code is required" })
    .transform((value) => value.toUpperCase()),
  activationToken: z
    .string({ error: "Activation token is required" })
    .trim()
    .min(1, { error: "Activation token is required" }),
  businessName: businessNameField,
  googleReviewUrl: googleReviewUrlField,
});

export const updateCardSchema = z.object({
  id: z.uuid({ error: "Invalid card id" }),
  businessName: businessNameField,
  googleReviewUrl: googleReviewUrlField,
});

export const updateCardStatusSchema = z.object({
  id: z.uuid({ error: "Invalid card id" }),
  status: z.enum(ADMIN_TOGGLE_STATUSES, { error: "Invalid status" }),
});

export const cardIdSchema = z.object({
  id: z.uuid({ error: "Invalid card id" }),
});

export const generateCardsSchema = z.object({
  count: z.coerce
    .number({ error: "Enter how many cards to generate" })
    .int({ error: "Use a whole number" })
    .min(1, { error: "Generate at least 1 card" })
    .max(100, { error: "Generate at most 100 cards at a time" }),
});

export type ActivateCardInput = z.infer<typeof activateCardSchema>;
export type UpdateCardInput = z.infer<typeof updateCardSchema>;
export type UpdateCardStatusInput = z.infer<typeof updateCardStatusSchema>;
export type CardIdInput = z.infer<typeof cardIdSchema>;
export type GenerateCardsInput = z.infer<typeof generateCardsSchema>;
