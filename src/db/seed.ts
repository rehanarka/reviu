import { config } from "dotenv";

config({ path: [".env.local", ".env"] });

import { cards } from "./schema";
import { getDb } from "./index";
import { formatCardCode, generateActivationToken } from "@/lib/card-code";

const CARD_COUNT = 5;

async function main() {
  const db = getDb();

  const now = new Date();
  const values = Array.from({ length: CARD_COUNT }, (_, index) => ({
    code: formatCardCode(index + 1),
    activationToken: generateActivationToken(),
    qrCreatedAt: now,
  }));

  const inserted = await db
    .insert(cards)
    .values(values)
    .onConflictDoNothing({ target: cards.code })
    .returning();

  if (inserted.length === 0) {
    console.log("No new cards created — those codes already exist.");
    return;
  }

  console.log(`Created ${inserted.length} card(s):\n`);
  for (const card of inserted) {
    console.log(`  ${card.code}   activation token: ${card.activationToken}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
