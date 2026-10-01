"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

const TABS = [
  { value: "all", label: "All" },
  { value: "income", label: "In" },
  { value: "expense", label: "Out" },
];

export function FinanceFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeType = searchParams.get("type") ?? "all";
  const date = searchParams.get("date") ?? "";

  const buildHref = (type: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (type === "all") {
      params.delete("type");
    } else {
      params.set("type", type);
    }

    const query = params.toString();

    return query ? `/dashboard/finance?${query}` : "/dashboard/finance";
  };

  const updateDate = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("date", value);
    } else {
      params.delete("date");
    }

    const query = params.toString();
    router.replace(query ? `/dashboard/finance?${query}` : "/dashboard/finance");
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <nav aria-label="Filter entries by type" className="flex flex-wrap gap-1.5">
        {TABS.map((tab) => {
          const isCurrent = activeType === tab.value;

          return (
            <Link
              key={tab.value}
              href={buildHref(tab.value)}
              aria-current={isCurrent ? "page" : undefined}
              className={`inline-flex min-h-9 items-center rounded-full border px-3 text-xs font-medium transition ${
                isCurrent
                  ? "border-primary bg-primary text-white"
                  : "border-line bg-white text-ink-soft hover:border-primary/30 hover:text-ink"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        <label htmlFor="date-filter" className="text-xs font-medium text-ink-soft">
          Date
        </label>
        <input
          id="date-filter"
          type="date"
          value={date}
          onChange={(event) => updateDate(event.target.value)}
          className="min-h-9 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/15"
        />
        {date ? (
          <button
            type="button"
            onClick={() => updateDate("")}
            className="text-xs text-ink-soft underline underline-offset-2 transition hover:text-ink"
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}
