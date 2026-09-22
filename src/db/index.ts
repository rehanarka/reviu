import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";

import * as schema from "./schema";

let database: NeonHttpDatabase<typeof schema> | undefined;

/**
 * Lazily creates the Drizzle client so that importing this module never throws
 * during build time (when `DATABASE_URL` may not be present).
 */
export function getDb(): NeonHttpDatabase<typeof schema> {
  if (!database) {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error(
        "DATABASE_URL is not set. Add it to your .env.local file (see .env.example).",
      );
    }

    database = drizzle(neon(connectionString), { schema });
  }

  return database;
}
