import type { FinanceSummary } from "@/interfaces/finance";
import { formatRupiah } from "@/lib/currency";

export function FinanceSummaryCards({ summary }: { summary: FinanceSummary }) {
  const items = [
    { label: "Money in", value: summary.income, tone: "text-success-deep", dot: "bg-success" },
    { label: "Money out", value: summary.expense, tone: "text-danger", dot: "bg-danger" },
    {
      label: "Balance",
      value: summary.balance,
      tone: summary.balance < 0 ? "text-danger" : "text-primary",
      dot: "bg-secondary",
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-line bg-white/60 p-5">
          <div className="flex items-center gap-2">
            <span aria-hidden className={`size-2 rounded-full ${item.dot}`} />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
              {item.label}
            </p>
          </div>
          <p className={`mt-3 font-display text-2xl ${item.tone}`}>{formatRupiah(item.value)}</p>
        </div>
      ))}
    </section>
  );
}
