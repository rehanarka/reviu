import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/button";
import { cardController } from "@/controllers/card.controller";

export const metadata: Metadata = {
  title: "Find a review page — Reviu",
};

export default async function FindPage(props: PageProps<"/find">) {
  const searchParams = await props.searchParams;
  const query = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const businesses = query ? await cardController.searchBusinesses(query) : [];

  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">Directory</p>
      <h1 className="mt-3 font-display text-3xl leading-tight text-ink">Find a review page</h1>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-soft">
        Type a business name to jump straight to its Google review page. Only businesses with a live
        card appear here.
      </p>

      <form action="/find" className="mt-7 flex gap-2">
        <label htmlFor="q" className="sr-only">
          Business name
        </label>
        <input
          id="q"
          name="q"
          defaultValue={query}
          placeholder="Kopi Senja"
          autoComplete="off"
          className="min-h-11 w-full rounded-lg border border-line bg-white px-3 text-base text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-secondary focus:ring-2 focus:ring-secondary/15 sm:text-sm"
        />
        <Button type="submit" variant="primary">
          Search
        </Button>
      </form>

      {query ? (
        businesses.length > 0 ? (
          <ul className="mt-7 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white/60">
            {businesses.map((business) => (
              <li key={business.code}>
                <Link
                  href={`/c/${business.code}`}
                  className="flex items-center justify-between gap-4 px-4 py-4 transition hover:bg-paper-deep"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-ink">
                      {business.businessName}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] text-ink-soft">
                      {business.code}
                    </span>
                  </span>
                  <span aria-hidden className="font-mono text-xs text-secondary">
                    review →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-7 rounded-2xl border border-dashed border-line bg-white/40 px-5 py-10 text-center text-sm text-ink-soft">
            No live business matches <span className="font-mono text-ink">{query}</span>.
          </p>
        )
      ) : null}
    </main>
  );
}
