import type { Metadata } from "next";

import { FinanceFilters } from "@/components/finance-filters";
import { FinanceForm } from "@/components/finance-form";
import { FinanceSummaryCards } from "@/components/finance-summary";
import { Modal } from "@/components/modal";
import { TransactionsList } from "@/components/transactions-list";
import { financeController } from "@/controllers/finance.controller";
import { requireAdmin } from "@/lib/auth";

import { createTransactionAction } from "./actions";

export const metadata: Metadata = {
  title: "Finance — Reviu",
};

export default async function FinancePage(props: PageProps<"/dashboard/finance">) {
  await requireAdmin();

  const searchParams = await props.searchParams;
  const isFiltered = Boolean(searchParams.type || searchParams.date);

  const [transactions, summary] = await Promise.all([
    financeController.listTransactions({ type: searchParams.type, date: searchParams.date }),
    financeController.getSummary(),
  ]);

  return (
    <div className="flex flex-col gap-7">
      <section className="flex flex-col gap-5 rounded-2xl border border-line bg-paper-deep/50 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div>
          <h1 className="font-display text-2xl text-ink">Finance</h1>
          <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-ink-soft">
            Track money in and money out. Every entry needs a title and a nominal — the date and a
            note are optional.
          </p>
        </div>
        <Modal
          label="Add entry"
          title="Add entry"
          description="Record money in or money out. Title and nominal are required."
          triggerVariant="primary"
          triggerSize="md"
        >
          <FinanceForm action={createTransactionAction} />
        </Modal>
      </section>

      <FinanceSummaryCards summary={summary} />

      <section className="flex flex-col gap-4">
        <FinanceFilters />

        {transactions.length > 0 ? (
          <TransactionsList transactions={transactions} />
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-white/40 px-6 py-14 text-center">
            <p className="font-display text-lg text-ink">
              {isFiltered ? "No entries match that filter" : "No entries yet"}
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
              {isFiltered
                ? "Try another type or date, or clear the filters."
                : "Add your first income or expense above and the balance updates instantly."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
