import { z } from "zod";

import type { FieldErrors } from "@/interfaces/common";
import {
  TRANSACTION_TYPES,
  type CreateTransactionResult,
  type DeleteTransactionResult,
  type FinanceSummary,
  type TransactionSummary,
} from "@/interfaces/finance";
import { financeService } from "@/services/finance.service";
import { createTransactionSchema, transactionIdSchema } from "@/validators/finance";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export type FinanceListFilters = {
  type?: string | string[];
  date?: string | string[];
};

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function validationFailure(error: z.ZodError): {
  ok: false;
  type: "validation";
  fieldErrors: FieldErrors;
} {
  return { ok: false, type: "validation", fieldErrors: z.flattenError(error).fieldErrors };
}

async function createTransaction(rawInput: unknown): Promise<CreateTransactionResult> {
  const parsed = createTransactionSchema.safeParse(rawInput);

  if (!parsed.success) {
    return validationFailure(parsed.error);
  }

  await financeService.createTransaction(parsed.data);

  return { ok: true };
}

async function listTransactions(
  rawFilters: FinanceListFilters = {},
): Promise<TransactionSummary[]> {
  const typeParam = firstValue(rawFilters.type);
  const type = TRANSACTION_TYPES.find((candidate) => candidate === typeParam);
  const rawDate = firstValue(rawFilters.date)?.trim();
  const date = rawDate && DATE_PATTERN.test(rawDate) ? rawDate : undefined;

  return financeService.listTransactions({ type, date });
}

async function getSummary(): Promise<FinanceSummary> {
  return financeService.getSummary();
}

async function deleteTransaction(rawInput: unknown): Promise<DeleteTransactionResult> {
  const parsed = transactionIdSchema.safeParse(rawInput);

  if (!parsed.success) {
    return { ok: false, type: "not_found" };
  }

  const outcome = await financeService.deleteTransaction(parsed.data.id);

  return outcome === "deleted" ? { ok: true } : { ok: false, type: "not_found" };
}

export const financeController = {
  createTransaction,
  listTransactions,
  getSummary,
  deleteTransaction,
};
