import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

function databaseUrl() {
  return process.env.DATABASE_URL?.trim() || "file:local.db";
}

function authToken() {
  return process.env.DATABASE_AUTH_TOKEN?.trim() || undefined;
}

export const client = createClient({
  url: databaseUrl(),
  authToken: authToken(),
});

export const db = drizzle(client, { schema });
