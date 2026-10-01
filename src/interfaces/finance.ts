import type { FieldErrors } from "@/interfaces/common";

export const TRANSACTION_TYPES = ["income", "expense"] as const;

export type TransactionType = (typeof TRANSACTION_TYPES)[number];

/** Filters for the finance ledger. `date` is a `YYYY-MM-DD` day. */
export type FinanceFilters = {
  type?: TransactionType;
  date?: string;
};

/** A single money movement as exposed to the dashboard. Amounts are whole rupiah. */
export type TransactionSummary = {
  id: string;
  title: string;
  type: TransactionType;
  amount: number;
  note: string | null;
  occurredAt: Date;
  createdAt: Date;
};

/** Aggregated totals for the finance dashboard, all in whole rupiah. */
export type FinanceSummary = {
  income: number;
  expense: number;
  balance: number;
};

export type CreateTransactionResult =
  | { ok: true }
  | { ok: false; type: "validation"; fieldErrors: FieldErrors };

export type DeleteTransactionResult = { ok: true } | { ok: false; type: "not_found" };

export type TransactionFormState = CreateTransactionResult | null;

export type CreateTransactionAction = (
  state: TransactionFormState,
  formData: FormData,
) => Promise<TransactionFormState>;
