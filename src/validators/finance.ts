import { z } from "zod";

import { TRANSACTION_TYPES } from "@/interfaces/finance";

const titleField = z
  .string({ error: "Title is required" })
  .trim()
  .min(1, { error: "Title is required" })
  .max(120, { error: "Title must be 120 characters or fewer" });

const amountField = z.coerce
  .number({ error: "Enter a nominal" })
  .int({ error: "Use a whole number of rupiah" })
  .positive({ error: "Nominal must be greater than zero" })
  .max(999_999_999_999, { error: "That nominal is too large" });

const noteField = z
  .string()
  .trim()
  .max(240, { error: "Note must be 240 characters or fewer" })
  .optional()
  .transform((value) => (value ? value : undefined));

/** An empty date field means "now"; otherwise the posted `YYYY-MM-DD` is used. */
const occurredAtField = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? new Date(value) : new Date()))
  .refine((date) => !Number.isNaN(date.getTime()), { error: "Enter a valid date" });

export const createTransactionSchema = z.object({
  title: titleField,
  type: z.enum(TRANSACTION_TYPES, { error: "Choose money in or money out" }),
  amount: amountField,
  note: noteField,
  occurredAt: occurredAtField,
});

export const transactionIdSchema = z.object({
  id: z.uuid({ error: "Invalid transaction id" }),
});

export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type TransactionIdInput = z.infer<typeof transactionIdSchema>;
