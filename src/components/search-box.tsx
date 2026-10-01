"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

type SearchBoxProps = {
  /** Route the query is written to, e.g. `/dashboard`. */
  basePath: string;
  placeholder?: string;
  paramName?: string;
  /** How long to wait after the last keystroke before searching. */
  delay?: number;
};

/**
 * Live search input: types into the URL after a short pause so the server
 * re-renders with the new query. Existing params (e.g. a status filter) are kept.
 */
export function SearchBox({
  basePath,
  placeholder,
  paramName = "q",
  delay = 350,
}: SearchBoxProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(() => searchParams.get(paramName) ?? "");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const trimmed = value.trim();
    const current = searchParams.get(paramName) ?? "";

    if (trimmed === current) {
      return;
    }

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (trimmed) {
        params.set(paramName, trimmed);
      } else {
        params.delete(paramName);
      }

      const query = params.toString();
      startTransition(() => {
        router.replace(query ? `${basePath}?${query}` : basePath);
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [value, searchParams, basePath, paramName, delay, router]);

  return (
    <div className="relative w-full sm:w-64">
      <label htmlFor={`${paramName}-search`} className="sr-only">
        Search
      </label>
      <input
        id={`${paramName}-search`}
        name={paramName}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="min-h-11 w-full rounded-lg border border-line bg-white px-3 pr-9 text-base text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-secondary focus:ring-2 focus:ring-secondary/15 sm:text-sm"
      />
      {isPending ? (
        <span aria-hidden className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-soft">
          …
        </span>
      ) : null}
    </div>
  );
}
