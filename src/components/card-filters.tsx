import Link from "next/link";

import { SearchBox } from "@/components/search-box";
import { CARD_STATUSES, type CardStatus } from "@/interfaces/card";

const TABS = [{ value: "all", label: "All" }].concat(
  CARD_STATUSES.map((status) => ({
    value: status as string,
    label: status.charAt(0).toUpperCase() + status.slice(1),
  })),
);

export function CardFilters({ status, search }: { status?: CardStatus; search?: string }) {
  const buildHref = (tabValue: string) => {
    const params = new URLSearchParams();

    if (tabValue !== "all") {
      params.set("status", tabValue);
    }

    if (search) {
      params.set("q", search);
    }

    const query = params.toString();

    return query ? `/dashboard?${query}` : "/dashboard";
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <nav aria-label="Filter cards by status" className="flex flex-wrap gap-1.5">
        {TABS.map((tab) => {
          const isCurrent = tab.value === "all" ? !status : status === tab.value;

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

      <SearchBox basePath="/dashboard" placeholder="Search code or business" />
    </div>
  );
}
