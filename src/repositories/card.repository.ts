import { and, asc, desc, eq, ilike, isNotNull, or } from "drizzle-orm";

import { getDb } from "@/db";
import { cards, type Card } from "@/db/schema";
import type { CardStatus } from "@/interfaces/card";

type CardFilters = {
  status?: CardStatus;
  search?: string;
};

type CardDetails = {
  businessName: string;
  googleReviewUrl: string;
};

/** A freshly issued card. `qrCreatedAt` is set because a new card ships QR-ready. */
type NewCardValues = {
  code: string;
  activationToken: string;
  qrCreatedAt: Date;
};

async function findByCode(code: string): Promise<Card | null> {
  const [card] = await getDb()
    .select()
    .from(cards)
    .where(eq(cards.code, code))
    .limit(1);

  return card ?? null;
}

async function findById(id: string): Promise<Card | null> {
  const [card] = await getDb()
    .select()
    .from(cards)
    .where(eq(cards.id, id))
    .limit(1);

  return card ?? null;
}

async function list({ status, search }: CardFilters = {}): Promise<Card[]> {
  const conditions = [];

  if (status) {
    conditions.push(eq(cards.status, status));
  }

  if (search) {
    const pattern = `%${search}%`;
    conditions.push(or(ilike(cards.code, pattern), ilike(cards.businessName, pattern)));
  }

  return getDb()
    .select()
    .from(cards)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(asc(cards.code));
}

async function markActivated(id: string, data: CardDetails): Promise<Card | null> {
  const [card] = await getDb()
    .update(cards)
    .set({
      status: "active",
      businessName: data.businessName,
      googleReviewUrl: data.googleReviewUrl,
    })
    .where(eq(cards.id, id))
    .returning();

  return card ?? null;
}

async function updateDetails(id: string, data: CardDetails): Promise<Card | null> {
  const [card] = await getDb()
    .update(cards)
    .set({
      businessName: data.businessName,
      googleReviewUrl: data.googleReviewUrl,
    })
    .where(eq(cards.id, id))
    .returning();

  return card ?? null;
}

async function setStatus(id: string, status: CardStatus): Promise<Card | null> {
  const [card] = await getDb().update(cards).set({ status }).where(eq(cards.id, id)).returning();

  return card ?? null;
}

/** Clears the claimed details and returns the card to its unclaimed state. */
async function resetCard(id: string): Promise<Card | null> {
  const [card] = await getDb()
    .update(cards)
    .set({ status: "inactive", businessName: null, googleReviewUrl: null })
    .where(eq(cards.id, id))
    .returning();

  return card ?? null;
}

async function markQrCreated(id: string): Promise<Card | null> {
  const [card] = await getDb()
    .update(cards)
    .set({ qrCreatedAt: new Date() })
    .where(eq(cards.id, id))
    .returning();

  return card ?? null;
}

async function createMany(values: NewCardValues[]): Promise<Card[]> {
  if (values.length === 0) {
    return [];
  }

  return getDb().insert(cards).values(values).returning();
}

/**
 * Highest sequence number in use, derived from codes like `CARD-000042`.
 * Codes are zero-padded, so ordering by code is equivalent to ordering by number.
 */
async function findLatestSequence(): Promise<number> {
  const [row] = await getDb()
    .select({ code: cards.code })
    .from(cards)
    .where(ilike(cards.code, "CARD-%"))
    .orderBy(desc(cards.code))
    .limit(1);

  if (!row) {
    return 0;
  }

  const parsed = Number.parseInt(row.code.replace(/^CARD-/, ""), 10);

  return Number.isNaN(parsed) ? 0 : parsed;
}

/** Live cards (active, with a destination) whose business name matches the query. */
async function listLiveByBusinessName(query: string, limit: number): Promise<Card[]> {
  return getDb()
    .select()
    .from(cards)
    .where(
      and(
        eq(cards.status, "active"),
        isNotNull(cards.businessName),
        isNotNull(cards.googleReviewUrl),
        ilike(cards.businessName, `%${query}%`),
      ),
    )
    .orderBy(asc(cards.businessName), asc(cards.code))
    .limit(limit);
}

export const cardRepository = {
  findByCode,
  findById,
  list,
  listLiveByBusinessName,
  markActivated,
  updateDetails,
  setStatus,
  resetCard,
  markQrCreated,
  createMany,
  findLatestSequence,
};
