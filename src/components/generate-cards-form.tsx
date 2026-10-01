"use client";

import { useActionState, useEffect } from "react";

import { Button } from "@/components/button";
import { useModalClose } from "@/components/modal";
import type { GenerateCardsAction } from "@/interfaces/card";

export function GenerateCardsForm({ action }: { action: GenerateCardsAction }) {
  const [state, formAction, isPending] = useActionState(action, null);
  const close = useModalClose();

  useEffect(() => {
    if (state?.ok) {
      close();
    }
  }, [state, close]);

  const fieldError = state && !state.ok ? state.fieldErrors?.count?.[0] : undefined;

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="count" className="text-sm font-medium text-ink">
          How many cards
        </label>
        <input
          id="count"
          name="count"
          type="number"
          min={1}
          max={100}
          defaultValue={10}
          className="min-h-11 w-full rounded-lg border border-line bg-white px-3 text-base text-ink outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/15 sm:text-sm"
        />
        {fieldError ? <p className="text-sm text-danger">{fieldError}</p> : null}
      </div>

      <Button type="submit" variant="primary" disabled={isPending}>
        {isPending ? "Generating…" : "Generate cards"}
      </Button>
    </form>
  );
}
