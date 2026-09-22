"use client";

import { useActionState } from "react";

import { Button } from "@/components/button";
import type { GenerateCardsAction } from "@/interfaces/card";

export function GenerateCardsForm({ action }: { action: GenerateCardsAction }) {
  const [state, formAction, isPending] = useActionState(action, null);

  const fieldError = state && !state.ok ? state.fieldErrors?.count?.[0] : undefined;

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <div className="flex items-end gap-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="count" className="text-xs font-medium text-ink-soft">
            How many cards
          </label>
          <input
            id="count"
            name="count"
            type="number"
            min={1}
            max={100}
            defaultValue={10}
            className="min-h-11 w-28 rounded-lg border border-line bg-white px-3 text-base text-ink outline-none transition focus:border-stamp focus:ring-2 focus:ring-stamp/15 sm:text-sm"
          />
        </div>
        <Button type="submit" variant="primary" disabled={isPending}>
          {isPending ? "Generating…" : "Generate cards"}
        </Button>
      </div>

      {fieldError ? <p className="text-sm text-red-600">{fieldError}</p> : null}

      {state?.ok ? (
        <p role="status" className="text-sm text-emerald-700">
          Created {state.created} card{state.created === 1 ? "" : "s"}. They start inactive.
        </p>
      ) : null}

      <p className="text-xs text-ink-soft">
        Codes continue from the last issued card and stay inactive until a business claims them.
      </p>
    </form>
  );
}
