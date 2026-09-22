import Link from "next/link";

import { Button } from "@/components/button";
import { CARD_STATUSES, type CardStatus } from "@/interfaces/card";

const TABS = [{ value: "all", label: "All" }].concat(
  CARD_STATUSES.map((status) => ({
    value: status as string,
    label: status.charAt(0).toUpperCase() + status.slice(1),
  })),
);

export function CardFilters({ status, search }: { status?: CardStatus; search?: string }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <nav aria-label="Filter cards by status" className="flex flex-wrap gap-1.5">
        {TABS.map((tab) => {
          const isCurrent = tab.value === "all" ? !status : status === tab.value;
          const href = tab.value === "all" ? "/dashboard" : `/dashboard?status=${tab.value}`;

          return (
            <Link
              key={tab.value}
              href={href}
              aria-current={isCurrent ? "page" : undefined}
              className={`inline-flex min-h-9 items-center rounded-full border px-3 text-xs font-medium transition ${
                isCurrent
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <form action="/dashboard" className="flex gap-2">
        {status ? <input type="hidden" name="status" value={status} /> : null}
        <label htmlFor="q" className="sr-only">
          Search by card code or business name
        </label>
        <input
          id="q"
          name="q"
          defaultValue={search ?? ""}
          placeholder="Search code or business"
          className="min-h-11 w-full rounded-lg border border-line bg-white px-3 text-base text-ink outline-none transition focus:border-stamp focus:ring-2 focus:ring-stamp/15 sm:w-64 sm:text-sm"
        />
        <Button type="submit" variant="secondary">
          Search
        </Button>
      </form>
    </div>
  );
}
