"use client";

import { useActionState, useEffect } from "react";

import { Button } from "@/components/button";
import { useModalClose } from "@/components/modal";
import { TextField } from "@/components/text-field";
import type { CreateTransactionAction } from "@/interfaces/finance";

const TYPES = [
  { value: "income", label: "Money in" },
  { value: "expense", label: "Money out" },
] as const;

export function FinanceForm({ action }: { action: CreateTransactionAction }) {
  const [state, formAction, isPending] = useActionState(action, null);
  const close = useModalClose();

  useEffect(() => {
    if (state?.ok) {
      close();
    }
  }, [state, close]);

  const fieldErrors = state && !state.ok ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1.5 text-sm font-medium text-ink">Type</legend>
        <div className="grid grid-cols-2 gap-2">
          {TYPES.map((type, index) => (
            <label key={type.value} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={type.value}
                defaultChecked={index === 0}
                className="peer sr-only"
              />
              <span className="flex min-h-11 items-center justify-center rounded-lg border border-line bg-white text-sm font-medium text-ink-soft transition peer-checked:border-secondary peer-checked:bg-secondary/10 peer-checked:text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-secondary/30">
                {type.label}
              </span>
            </label>
          ))}
        </div>
        {fieldErrors?.type?.[0] ? (
          <p className="text-sm text-danger">{fieldErrors.type[0]}</p>
        ) : null}
      </fieldset>

      <TextField
        name="title"
        label="Title"
        placeholder="Coffee beans restock"
        error={fieldErrors?.title?.[0]}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <TextField
          name="amount"
          type="number"
          label="Nominal (Rp)"
          placeholder="150000"
          error={fieldErrors?.amount?.[0]}
        />
        <TextField name="occurredAt" type="date" label="Date" error={fieldErrors?.occurredAt?.[0]} />
      </div>

      <TextField
        name="note"
        label="Note (optional)"
        placeholder="Optional detail"
        error={fieldErrors?.note?.[0]}
      />

      <Button type="submit" variant="primary" disabled={isPending} className="mt-1">
        {isPending ? "Saving…" : "Save entry"}
      </Button>
    </form>
  );
}
