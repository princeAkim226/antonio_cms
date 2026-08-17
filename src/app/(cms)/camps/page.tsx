import Link from "next/link";
import { asc } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { camps } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { deleteCampAction } from "@/lib/actions";
import { DeleteButton, PageHeader } from "@/components/ui";

export default async function CampsPage() {
  await ensureSchema();
  const rows = await db.select().from(camps).orderBy(asc(camps.sortOrder));

  return (
    <>
      <PageHeader title="Summer Camp" actionHref="/camps/nouveau" actionLabel="Ajouter" />
      <ul className="divide-y divide-[var(--line)] border border-[var(--line)]">
        {rows.map((row) => (
          <li key={row.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p>{parseMsg(row.titleJson).fr}</p>
              <p className="text-sm text-mist">{row.upcoming ? "Nouveau camp" : "Camp passé"}</p>
            </div>
            <div className="flex gap-2">
              <Link href={`/camps/${row.id}`} className="btn-ghost btn">
                Modifier
              </Link>
              <DeleteButton action={deleteCampAction} id={row.id} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
