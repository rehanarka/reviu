import { z } from "zod";

import type { FieldErrors } from "@/interfaces/common";
import {
  CARD_STATUSES,
  type ActivateCardResult,
  type BusinessListing,
  type CardActionResult,
  type CardRedirectResult,
  type CardSummary,
  type CardUpdateResult,
  type GenerateCardsResult,
} from "@/interfaces/card";
import { cardService } from "@/services/card.service";
import {
  activateCardSchema,
  cardIdSchema,
  generateCardsSchema,
  updateCardSchema,
  updateCardStatusSchema,
} from "@/validators/card";

export type CardListFilters = {
  status?: string | string[];
  search?: string | string[];
};

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function validationFailure(error: z.ZodError): {
  ok: false;
  type: "validation";
  fieldErrors: FieldErrors;
} {
  return { ok: false, type: "validation", fieldErrors: z.flattenError(error).fieldErrors };
}

async function resolveRedirect(rawCode: string): Promise<CardRedirectResult> {
  return cardService.resolveRedirect(rawCode.trim().toUpperCase());
}

async function activate(rawInput: unknown): Promise<ActivateCardResult> {
  const parsed = activateCardSchema.safeParse(rawInput);

  if (!parsed.success) {
    return { ok: false, error: validationFailure(parsed.error) };
  }

  const outcome = await cardService.activate(parsed.data);

  if (outcome.status === "activated") {
    return { ok: true };
  }

  return { ok: false, error: { type: outcome.status } };
}

async function listCards(rawFilters: CardListFilters): Promise<CardSummary[]> {
  const statusParam = firstValue(rawFilters.status);
  const status = CARD_STATUSES.find((candidate) => candidate === statusParam);
  const search = firstValue(rawFilters.search)?.trim() || undefined;

  return cardService.listCards({ status, search });
}

async function getCardDetail(id: string): Promise<CardSummary | null> {
  return cardService.getCard(id);
}

async function updateCard(rawInput: unknown): Promise<CardUpdateResult> {
  const parsed = updateCardSchema.safeParse(rawInput);

  if (!parsed.success) {
    return validationFailure(parsed.error);
  }

  const outcome = await cardService.updateCard(parsed.data);

  return outcome === "updated" ? { ok: true } : { ok: false, type: "not_found" };
}

async function updateCardStatus(rawInput: unknown): Promise<CardActionResult> {
  const parsed = updateCardStatusSchema.safeParse(rawInput);

  if (!parsed.success) {
    return { ok: false, type: "not_found" };
  }

  const outcome = await cardService.setCardStatus(parsed.data);

  return outcome === "updated" ? { ok: true } : { ok: false, type: "not_found" };
}

async function markQrCreated(rawInput: unknown): Promise<CardActionResult> {
  const parsed = cardIdSchema.safeParse(rawInput);

  if (!parsed.success) {
    return { ok: false, type: "not_found" };
  }

  const outcome = await cardService.markQrCreated(parsed.data.id);

  return outcome === "created" ? { ok: true } : { ok: false, type: "not_found" };
}

async function generateCards(rawInput: unknown): Promise<GenerateCardsResult> {
  const parsed = generateCardsSchema.safeParse(rawInput);

  if (!parsed.success) {
    return validationFailure(parsed.error);
  }

  const created = await cardService.generateCards(parsed.data.count);

  return { ok: true, created };
}

async function searchBusinesses(query: string): Promise<BusinessListing[]> {
  const trimmed = query.trim();

  if (trimmed.length === 0) {
    return [];
  }

  return cardService.searchLiveBusinesses(trimmed);
}

export const cardController = {
  resolveRedirect,
  activate,
  listCards,
  getCardDetail,
  searchBusinesses,
  updateCard,
  updateCardStatus,
  markQrCreated,
  generateCards,
};
