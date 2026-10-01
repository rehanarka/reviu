import type { CardStatus } from "@/interfaces/card";

const STATUS_STYLES: Record<CardStatus, string> = {
  active: "border-success/40 bg-success/10 text-success-deep",
  inactive: "border-accent bg-accent/20 text-warning",
};

const STATUS_LABELS: Record<CardStatus, string> = {
  active: "Active",
  inactive: "Inactive",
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
