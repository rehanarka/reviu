import { and, desc, eq, gte, lt, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { transactions, type Transaction } from "@/db/schema";
import type { FinanceFilters, FinanceSummary, TransactionType } from "@/interfaces/finance";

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

async function list(filters: FinanceFilters = {}): Promise<Transaction[]> {
  const conditions = [];

  if (filters.type) {
    conditions.push(eq(transactions.type, filters.type));
  }

  if (filters.date) {
    const start = new Date(`${filters.date}T00:00:00.000Z`);

    if (!Number.isNaN(start.getTime())) {
      const end = new Date(start);
      end.setUTCDate(end.getUTCDate() + 1);
      conditions.push(gte(transactions.occurredAt, start));
      conditions.push(lt(transactions.occurredAt, end));
    }
  }

  return getDb()
    .select()
    .from(transactions)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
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
