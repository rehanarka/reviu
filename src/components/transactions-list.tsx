import { deleteTransactionAction } from "@/app/dashboard/finance/actions";
import { DeleteTransactionButton } from "@/components/delete-transaction-button";
import type { TransactionSummary } from "@/interfaces/finance";
import { formatRupiah } from "@/lib/currency";

const DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function TransactionsList({ transactions }: { transactions: TransactionSummary[] }) {
  return (
    <ul className="overflow-hidden rounded-2xl border border-line bg-white/60">
      {transactions.map((transaction) => {
        const isIncome = transaction.type === "income";

        return (
          <li
            key={transaction.id}
            className="grid grid-cols-1 gap-3 border-b border-line px-4 py-4 last:border-b-0 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-5"
          >
            <span
              className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                isIncome
                  ? "border-success/40 bg-success/10 text-success-deep"
                  : "border-danger/40 bg-danger/10 text-danger"
              }`}
            >
              <span aria-hidden className="size-1.5 rounded-full bg-current" />
              {isIncome ? "In" : "Out"}
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">{transaction.title}</p>
              <p className="truncate text-xs text-ink-soft">
                {DATE_FORMATTER.format(transaction.occurredAt)}
                {transaction.note ? ` · ${transaction.note}` : ""}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 md:justify-end">
              <span
                className={`font-mono text-sm ${isIncome ? "text-success-deep" : "text-danger"}`}
              >
                {isIncome ? "+" : "−"}
                {formatRupiah(transaction.amount)}
              </span>
              <DeleteTransactionButton
                transactionId={transaction.id}
                title={transaction.title}
                action={deleteTransactionAction}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
