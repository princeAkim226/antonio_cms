import { getClient, db } from "./client";
import { SCHEMA_SQL, SCHEMA_VERSION } from "./bootstrap";
import { migratePlayerColumns } from "./migrate";

export { db };

let schemaReady: Promise<void> | null = null;

async function runEnsureSchema() {
  const client = getClient();
  await client.executeMultiple(SCHEMA_SQL);
  await migratePlayerColumns(
    (sql) => client.execute(sql),
    async () => {
      const info = await client.execute("PRAGMA table_info(players)");
      return info.rows.map((row) => String(row.name));
    },
  );
  await client.execute({
    sql: `INSERT INTO site_meta (id, version, seeded) VALUES (1, ?, 0)
          ON CONFLICT(id) DO UPDATE SET version = excluded.version`,
    args: [SCHEMA_VERSION],
  });
  const meta = await client.execute("SELECT seeded FROM site_meta WHERE id = 1");
  if (!Number(meta.rows[0]?.seeded)) {
    const { seedDatabase } = await import("./seed");
    await seedDatabase();
  }
}

export function ensureSchema() {
  if (!schemaReady) {
    schemaReady = runEnsureSchema().catch((error) => {
      schemaReady = null;
      throw error;
    });
  }
  return schemaReady;
}
