import { config } from "dotenv";

config({ path: [".env.local", ".env"] });

import { inArray } from "drizzle-orm";

import { getDb } from "@/db";
import { cards } from "@/db/schema";
import { cardController } from "@/controllers/card.controller";
import { formatCardCode } from "@/lib/card-code";
import { cardRepository } from "@/repositories/card.repository";

const COUNT = 3;

async function main() {
  const before = await cardRepository.findLatestSequence();
  console.log("latest sequence before:", before);

  const result = await cardController.generateCards({ count: String(COUNT) });
  console.log("generateCards ->", result);

  const expected = Array.from({ length: COUNT }, (_, index) => formatCardCode(before + 1 + index));
  const created = await getDb().select().from(cards).where(inArray(cards.code, expected));

  console.log(
    "created rows:",
    created.map((card) => ({
      code: card.code,
      status: card.status,
      qrReady: card.qrCreatedAt instanceof Date,
      tokenLength: card.activationToken.length,
    })),
  );

  if (created.length > 0) {
    await getDb()
      .delete(cards)
      .where(
        inArray(
          cards.id,
          created.map((card) => card.id),
        ),
      );
    console.log(`cleaned up ${created.length} test card(s)`);
  }

  console.log("latest sequence after cleanup:", await cardRepository.findLatestSequence());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
