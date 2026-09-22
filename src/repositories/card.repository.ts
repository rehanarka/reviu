import { and, desc, eq, ilike, or } from "drizzle-orm";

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
    .orderBy(desc(cards.createdAt));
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

async function markQrCreated(id: string): Promise<Card | null> {
  const [card] = await getDb()
    .update(cards)
    .set({ qrCreatedAt: new Date() })
    .where(eq(cards.id, id))
    .returning();

  return card ?? null;
}

async function createMany(values: { code: string; activationToken: string }[]): Promise<Card[]> {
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

export const cardRepository = {
  findByCode,
  findById,
  list,
  markActivated,
  updateDetails,
  setStatus,
  markQrCreated,
  createMany,
  findLatestSequence,
};
