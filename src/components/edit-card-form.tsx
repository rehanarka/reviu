"use client";

import { useActionState } from "react";

import { Button } from "@/components/button";
import { PlaceIdHelp } from "@/components/place-id-help";
import { TextField } from "@/components/text-field";
import type { CardUpdateAction, CardSummary } from "@/interfaces/card";

export function EditCardForm({ action, card }: { action: CardUpdateAction; card: CardSummary }) {
  const [state, formAction, isPending] = useActionState(action, null);

  const fieldErrors =
    state && !state.ok && state.type === "validation" ? state.fieldErrors : undefined;
  const missing = state && !state.ok && state.type === "not_found";

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="id" value={card.id} />

      <TextField
        name="businessName"
        label="Business name"
        defaultValue={card.businessName ?? ""}
        error={fieldErrors?.businessName?.[0]}
      />
      <TextField
        name="googleReviewUrl"
        label="Review URL or Place ID"
        defaultValue={card.googleReviewUrl ?? ""}
        hint={
          <>
            Paste a review URL, or a Place ID like <span className="font-mono">ChIJ…</span> and
            we&apos;ll build the link. <PlaceIdHelp />
          </>
        }
        error={fieldErrors?.googleReviewUrl?.[0]}
      />

      {missing ? (
        <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm text-danger">
          This card no longer exists.
        </p>
      ) : null}

      {state?.ok ? (
        <p role="status" className="text-sm text-success-deep">
          Changes saved.
        </p>
      ) : null}

      <Button type="submit" variant="primary" disabled={isPending}>
        {isPending ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}
