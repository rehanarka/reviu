import { desc, eq, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { transactions, type Transaction } from "@/db/schema";
import type { FinanceSummary, TransactionType } from "@/interfaces/finance";

type NewTransactionValues = {
  title: string;
  type: TransactionType;
  amount: number;
  note: string | null;
  occurredAt: Date;
};

async function create(values: NewTransactionValues): Promise<Transaction> {
  const [transaction] = await getDb().insert(transactions).values(values).returning();

  return transaction;
}

async function list(): Promise<Transaction[]> {
  return getDb()
    .select()
    .from(transactions)
    .orderBy(desc(transactions.occurredAt), desc(transactions.createdAt));
}

async function deleteById(id: string): Promise<Transaction | null> {
  const [transaction] = await getDb().delete(transactions).where(eq(transactions.id, id)).returning();

  return transaction ?? null;
}

/**
 * Sums income and expense in the database. `sum(bigint)` comes back as a numeric
 * string, so the totals are coerced to numbers here.
 */
async function aggregateTotals(): Promise<FinanceSummary> {
  const [row] = await getDb()
    .select({
      income: sql<string>`coalesce(sum(case when ${transactions.type} = 'income' then ${transactions.amount} end), 0)`,
      expense: sql<string>`coalesce(sum(case when ${transactions.type} = 'expense' then ${transactions.amount} end), 0)`,
    })
    .from(transactions);

  const income = Number(row?.income ?? 0);
  const expense = Number(row?.expense ?? 0);

  return { income, expense, balance: income - expense };
}

export const financeRepository = {
  create,
  list,
  deleteById,
  aggregateTotals,
};
