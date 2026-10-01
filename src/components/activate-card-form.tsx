"use client";

import { useActionState } from "react";

import { Button } from "@/components/button";
import { PlaceIdHelp } from "@/components/place-id-help";
import { TextField } from "@/components/text-field";
import type { ActivateCardAction, ActivateCardError } from "@/interfaces/card";

const ERROR_MESSAGES: Record<Exclude<ActivateCardError["type"], "validation">, string> = {
  card_not_found: "We couldn't find a card with that code.",
  invalid_token: "The activation token doesn't match this card.",
  already_active: "This card has already been activated.",
};

export function ActivateCardForm({
  action,
  defaultCardCode,
}: {
  action: ActivateCardAction;
  defaultCardCode?: string;
}) {
  const [state, formAction, isPending] = useActionState(action, null);

  if (state?.ok) {
    return (
      <div role="status" className="rounded-xl border border-success/40 bg-success/10 p-4 text-sm text-success-deep">
        <p className="font-medium">Card activated</p>
        <p className="mt-1 leading-relaxed">
          Scanning or tapping this card now sends customers to your Google review page.
        </p>
      </div>
    );
  }

  const error = state && !state.ok ? state.error : null;
  const fieldErrors = error?.type === "validation" ? error.fieldErrors : undefined;
  const formError = error && error.type !== "validation" ? ERROR_MESSAGES[error.type] : null;

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <TextField
        name="cardCode"
        label="Card code"
        placeholder="CARD-000001"
        defaultValue={defaultCardCode}
        error={fieldErrors?.cardCode?.[0]}
      />
      <TextField
        name="activationToken"
        label="Activation token"
        placeholder="Printed on the card"
        error={fieldErrors?.activationToken?.[0]}
      />
      <TextField
        name="businessName"
        label="Business name"
        placeholder="Kopi Senja"
        error={fieldErrors?.businessName?.[0]}
      />
      <TextField
        name="googleReviewUrl"
        label="Review URL or Place ID"
        placeholder="https://g.page/r/... or ChIJ..."
        hint={
          <>
            Paste a review URL, or a Place ID like <span className="font-mono">ChIJ…</span> and
            we&apos;ll build the link. <PlaceIdHelp />
          </>
        }
        error={fieldErrors?.googleReviewUrl?.[0]}
      />

      {formError ? (
        <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm text-danger">
          {formError}
        </p>
      ) : null}

      <Button type="submit" variant="primary" disabled={isPending} className="mt-1">
        {isPending ? "Activating…" : "Activate card"}
      </Button>
    </form>
  );
}
