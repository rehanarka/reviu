import type { Transaction } from "@/db/schema";
import type { FinanceFilters, FinanceSummary, TransactionSummary } from "@/interfaces/finance";
import { financeRepository } from "@/repositories/finance.repository";
import type { CreateTransactionInput } from "@/validators/finance";

function toSummary(transaction: Transaction): TransactionSummary {
  return {
    id: transaction.id,
    title: transaction.title,
    type: transaction.type,
    amount: transaction.amount,
    note: transaction.note,
    occurredAt: transaction.occurredAt,
    createdAt: transaction.createdAt,
  };
}

async function createTransaction(input: CreateTransactionInput): Promise<void> {
  await financeRepository.create({
    title: input.title,
    type: input.type,
    amount: input.amount,
    note: input.note ?? null,
    occurredAt: input.occurredAt,
  });
}

async function listTransactions(filters: FinanceFilters = {}): Promise<TransactionSummary[]> {
  const rows = await financeRepository.list(filters);

  return rows.map(toSummary);
}

async function getSummary(): Promise<FinanceSummary> {
  return financeRepository.aggregateTotals();
}

async function deleteTransaction(id: string): Promise<"deleted" | "not_found"> {
  const deleted = await financeRepository.deleteById(id);

  return deleted ? "deleted" : "not_found";
}

export const financeService = {
  createTransaction,
  listTransactions,
  getSummary,
  deleteTransaction,
};
