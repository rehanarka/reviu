import type { CardStatus } from "@/interfaces/card";

const STATUS_STYLES: Record<CardStatus, string> = {
  active: "border-emerald-200 bg-emerald-50 text-emerald-800",
  inactive: "border-amber-200 bg-amber-50 text-amber-800",
  disabled: "border-line bg-paper-deep text-ink-soft",
};

const STATUS_LABELS: Record<CardStatus, string> = {
  active: "Active",
  inactive: "Inactive",
  disabled: "Disabled",
};

export function CardStatusBadge({ status }: { status: CardStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${STATUS_STYLES[status]}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {STATUS_LABELS[status]}
    </span>
  );
}
