import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

type DB = NodePgDatabase<typeof schema>;
const globalForDb = globalThis as unknown as { scDb?: DB };

function createDb(): DB {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local and configure it.");
  const pool = new Pool({
    connectionString,
    max: Number(process.env.DATABASE_POOL_MAX ?? 10),
    ssl:
      process.env.DATABASE_SSL === "true"
        ? { rejectUnauthorized: process.env.DATABASE_SSL_REJECT_UNAUTHORIZED !== "false" }
        : undefined,
  });
  return drizzle(pool, { schema });
}

/** Lazily creates one shared connection pool (reused across dev hot reloads). */
export function getDb(): DB {
  if (!globalForDb.scDb) globalForDb.scDb = createDb();
  return globalForDb.scDb;
}

export { schema };
