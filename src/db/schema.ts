import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import type { CardStatus } from "@/interfaces/card";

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
