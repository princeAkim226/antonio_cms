import Link from "next/link";
import { asc } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { players } from "@/db/schema";
import { deletePlayerAction } from "@/lib/actions";
import { DeleteButton, PageHeader } from "@/components/ui";

export default async function PlayersPage() {
  await ensureSchema();
  const rows = await db.select().from(players).orderBy(asc(players.sortOrder), asc(players.lastName));

  return (
    <>
      <PageHeader title="Joueurs" actionHref="/joueurs/nouveau" actionLabel="Ajouter" />
      <div className="overflow-x-auto border border-[var(--line)]">
        <table className="w-full text-left text-sm">
          <thead className="bg-ink-2 text-[0.68rem] uppercase tracking-widest text-gold">
            <tr>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">Catégorie</th>
              <th className="px-4 py-3">Publié</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-[var(--line)]">
                <td className="px-4 py-3">
                  {row.firstName} {row.lastName}
                </td>
                <td className="px-4 py-3 text-mist">
                  {[
                    row.academyGroup,
                    row.isTalent ? "talent" : null,
                    row.isContracted ? "contrat" : null,
                    row.club && !row.isContracted ? `club:${row.club}` : null,
                    row.freeAgentGroup,
                  ]
                    .filter(Boolean)
                    .join(" · ") || "—"}
                </td>
                <td className="px-4 py-3">{row.published ? "oui" : "non"}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link href={`/joueurs/${row.id}`} className="btn-ghost btn">
                      Modifier
                    </Link>
                    <DeleteButton action={deletePlayerAction} id={row.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
