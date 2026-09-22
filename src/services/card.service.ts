import type { Card } from "@/db/schema";
import { formatCardCode, generateActivationToken } from "@/lib/card-code";
import type {
  ActivationOutcome,
  BusinessListing,
  CardRedirectResult,
  CardStatus,
  CardSummary,
} from "@/interfaces/card";
import { cardRepository } from "@/repositories/card.repository";
import type { ActivateCardInput, UpdateCardInput } from "@/validators/card";

type CardFilters = {
  status?: CardStatus;
  search?: string;
};

function toSummary(card: Card): CardSummary {
  return {
    id: card.id,
    code: card.code,
    status: card.status,
    businessName: card.businessName,
    googleReviewUrl: card.googleReviewUrl,
    activationToken: card.activationToken,
    createdAt: card.createdAt,
    qrCreatedAt: card.qrCreatedAt,
  };
}

async function resolveRedirect(code: string): Promise<CardRedirectResult> {
  const card = await cardRepository.findByCode(code);

  if (!card) {
    return { kind: "not_found" };
  }

  if (card.status !== "active" || !card.googleReviewUrl) {
    return { kind: "needs_activation" };
  }

  return { kind: "ready", reviewUrl: card.googleReviewUrl };
}

async function activate(input: ActivateCardInput): Promise<ActivationOutcome> {
  const card = await cardRepository.findByCode(input.cardCode);

  if (!card) {
    return { status: "card_not_found" };
  }

  if (card.activationToken !== input.activationToken) {
    return { status: "invalid_token" };
  }

  if (card.status === "active") {
    return { status: "already_active" };
  }

  await cardRepository.markActivated(card.id, {
    businessName: input.businessName,
    googleReviewUrl: input.googleReviewUrl,
  });

  return { status: "activated" };
}

async function listCards(filters: CardFilters = {}): Promise<CardSummary[]> {
  const cards = await cardRepository.list(filters);

  return cards.map(toSummary);
}

async function getCard(id: string): Promise<CardSummary | null> {
  const card = await cardRepository.findById(id);

  return card ? toSummary(card) : null;
}

async function updateCard(input: UpdateCardInput): Promise<"updated" | "not_found"> {
  const existing = await cardRepository.findById(input.id);

  if (!existing) {
    return "not_found";
  }

  await cardRepository.updateDetails(input.id, {
    businessName: input.businessName,
    googleReviewUrl: input.googleReviewUrl,
  });

  // A saved destination is what makes a card live, so an admin can activate a
  // card without waiting for the business to run the token flow.
  if (existing.status === "inactive") {
    await cardRepository.setStatus(input.id, "active");
  }

  return "updated";
}

/**
 * Clears the business name and destination and puts the card back to inactive.
 * The card row, its code, and its printed QR all stay.
 */
async function resetCard(id: string): Promise<"reset" | "not_found"> {
  const card = await cardRepository.resetCard(id);

  return card ? "reset" : "not_found";
}

async function markQrCreated(id: string): Promise<"created" | "not_found"> {
  const card = await cardRepository.markQrCreated(id);

  return card ? "created" : "not_found";
}

/**
 * Creates `count` inactive cards, continuing the existing code sequence. The QR
 * is marked as created up front, because a card's QR only encodes `/c/<code>`
 * and never changes, so a new batch is printable straight away.
 */
async function generateCards(count: number): Promise<number> {
  const startSequence = (await cardRepository.findLatestSequence()) + 1;
  const now = new Date();

  const values = Array.from({ length: count }, (_, index) => ({
    code: formatCardCode(startSequence + index),
    activationToken: generateActivationToken(),
    qrCreatedAt: now,
  }));

  const created = await cardRepository.createMany(values);

  return created.length;
}

/**
 * Businesses that are live (active card with a destination) and match the name.
 * De-duplicated, because one business may hold several cards.
 */
async function searchLiveBusinesses(query: string): Promise<BusinessListing[]> {
  const matches = await cardRepository.listLiveByBusinessName(query, 20);
  const seen = new Set<string>();
  const listings: BusinessListing[] = [];

  for (const card of matches) {
    if (!card.businessName || !card.googleReviewUrl) {
      continue;
    }

    const key = card.businessName.toLowerCase();

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    listings.push({ businessName: card.businessName, code: card.code });
  }

  return listings;
}

export const cardService = {
  resolveRedirect,
  activate,
  listCards,
  getCard,
  searchLiveBusinesses,
  updateCard,
  resetCard,
  markQrCreated,
  generateCards,
};
