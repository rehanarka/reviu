import type { FieldErrors } from "@/interfaces/common";

export const CARD_STATUSES = ["inactive", "active", "disabled"] as const;

export type CardStatus = (typeof CARD_STATUSES)[number];

/** Statuses an admin is allowed to toggle between from the dashboard. */
export const ADMIN_TOGGLE_STATUSES = ["active", "disabled"] as const;

/** Card row shape exposed to the dashboard (the activation token is never exposed). */
export type CardSummary = {
  id: string;
  code: string;
  status: CardStatus;
  businessName: string | null;
  googleReviewUrl: string | null;
  createdAt: Date;
  qrCreatedAt: Date | null;
};

/**
 * Result of resolving a card code into a destination for the customer flow
 * (`/c/[code]`). The page decides how to react: redirect, render a notice, or 404.
 */
export type CardRedirectResult =
  | { kind: "not_found" }
  | { kind: "inactive" }
  | { kind: "disabled" }
  | { kind: "ready"; reviewUrl: string };

/**
 * Outcome of an activation attempt, produced by the card service and mapped to
 * user-facing messages by the controller/form.
 */
export type ActivationOutcome =
  | { status: "activated" }
  | { status: "card_not_found" }
  | { status: "invalid_token" }
  | { status: "already_active" };

export type ActivateCardError =
  | { type: "validation"; fieldErrors: FieldErrors }
  | { type: "card_not_found" }
  | { type: "invalid_token" }
  | { type: "already_active" };

export type ActivateCardResult = { ok: true } | { ok: false; error: ActivateCardError };

export type ActivateCardFormState = ActivateCardResult | null;

export type ActivateCardAction = (
  state: ActivateCardFormState,
  formData: FormData,
) => Promise<ActivateCardFormState>;

export type CardUpdateResult =
  | { ok: true }
  | { ok: false; type: "validation"; fieldErrors: FieldErrors }
  | { ok: false; type: "not_found" };

export type CardActionResult = { ok: true } | { ok: false; type: "not_found" };

export type GenerateCardsResult =
  | { ok: true; created: number }
  | { ok: false; type: "validation"; fieldErrors: FieldErrors };

export type CardUpdateFormState = CardUpdateResult | null;

export type CardUpdateAction = (
  state: CardUpdateFormState,
  formData: FormData,
) => Promise<CardUpdateFormState>;

export type GenerateCardsFormState = GenerateCardsResult | null;

export type GenerateCardsAction = (
  state: GenerateCardsFormState,
  formData: FormData,
) => Promise<GenerateCardsFormState>;
