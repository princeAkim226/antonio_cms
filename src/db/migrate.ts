/** Colonnes ajoutées après le schéma initial. Idempotent. */
export const PLAYER_COLUMN_MIGRATIONS: { name: string; sql: string }[] = [
  { name: "is_contracted", sql: "ALTER TABLE players ADD COLUMN is_contracted INTEGER NOT NULL DEFAULT 0" },
  { name: "contract_years", sql: "ALTER TABLE players ADD COLUMN contract_years TEXT" },
  { name: "remarks", sql: "ALTER TABLE players ADD COLUMN remarks TEXT" },
];

export async function migratePlayerColumns(
  execute: (sql: string) => Promise<unknown>,
  listColumns: () => Promise<string[]>,
) {
  const existing = new Set(await listColumns());
  for (const col of PLAYER_COLUMN_MIGRATIONS) {
    if (!existing.has(col.name)) {
      await execute(col.sql);
    }
  }
  // Anciens joueurs avec club → marqués sous contrat si pas encore flaggé
  await execute(`
    UPDATE players
    SET is_contracted = 1,
        contract_years = COALESCE(NULLIF(contract_years, ''), CAST(contract_year AS TEXT))
    WHERE (club IS NOT NULL AND club != '')
      AND is_contracted = 0
      AND (salary IS NOT NULL OR market_value IS NOT NULL OR contract_year IS NOT NULL)
  `);
}
