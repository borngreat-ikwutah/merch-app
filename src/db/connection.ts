import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "~/env";
import * as schema from "./schema";

const connectionString = env.DATABASE_URL;

// postgres-js works with any PostgreSQL database (local Podman container,
// Neon pooled endpoints, etc.) over the standard wire protocol.
const client = postgres(connectionString);

// Create the drizzle instance
export const db = drizzle({
  client: client,
  schema,
});

export type DB = typeof db;

export { client };
