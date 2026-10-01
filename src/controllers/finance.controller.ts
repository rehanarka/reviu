import { z } from "zod";

import type { FieldErrors } from "@/interfaces/common";
import type {
  CreateTransactionResult,
  DeleteTransactionResult,
  FinanceSummary,
  TransactionSummary,
} from "@/interfaces/finance";
import { financeService } from "@/services/finance.service";
import { createTransactionSchema, transactionIdSchema } from "@/validators/finance";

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

async function listTransactions(): Promise<TransactionSummary[]> {
  return financeService.listTransactions();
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
