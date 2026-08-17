import { createClient, type Client } from "@libsql/client";
import { drizzle, type LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./schema";

function databaseUrl() {
  return process.env.DATABASE_URL?.trim() || "file:local.db";
}

function authToken() {
  return process.env.DATABASE_AUTH_TOKEN?.trim() || undefined;
}

export function assertRemoteDatabase() {
  const url = databaseUrl();
  if (process.env.VERCEL && url.startsWith("file:")) {
    throw new Error(
      "Base locale impossible sur Vercel. Ajoute DATABASE_URL (Turso libsql://...) et DATABASE_AUTH_TOKEN dans les variables d’environnement du projet.",
    );
  }
}

let _client: Client | null = null;
let _db: LibSQLDatabase<typeof schema> | null = null;

export function getClient() {
  assertRemoteDatabase();
  if (!_client) {
    _client = createClient({
      url: databaseUrl(),
      authToken: authToken(),
    });
  }
  return _client;
}

export const db = new Proxy({} as LibSQLDatabase<typeof schema>, {
  get(_target, prop) {
    if (!_db) {
      _db = drizzle(getClient(), { schema });
    }
    const value = Reflect.get(_db as object, prop, _db) as unknown;
    return typeof value === "function" ? value.bind(_db) : value;
  },
});
