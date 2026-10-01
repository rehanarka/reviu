import { bigint, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import type { CardStatus } from "@/interfaces/card";
import type { TransactionType } from "@/interfaces/finance";

export const cards = pgTable("cards", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: text("code").notNull().unique(),
  status: text("status").$type<CardStatus>().notNull().default("inactive"),
  businessName: text("business_name"),
  googleReviewUrl: text("google_review_url"),
  activationToken: text("activation_token").notNull(),
  qrCreatedAt: timestamp("qr_created_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type Card = typeof cards.$inferSelect;

export const transactions = pgTable("transactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  type: text("type").$type<TransactionType>().notNull(),
  amount: bigint("amount", { mode: "number" }).notNull(),
  note: text("note"),
  occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export type Transaction = typeof transactions.$inferSelect;
