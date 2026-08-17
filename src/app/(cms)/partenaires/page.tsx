import Link from "next/link";
import { asc } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { partners } from "@/db/schema";
import { deletePartnerAction } from "@/lib/actions";
import { DeleteButton, PageHeader } from "@/components/ui";

export default async function PartnersPage() {
  await ensureSchema();
  const rows = await db.select().from(partners).orderBy(asc(partners.sortOrder));

  return (
    <>
      <PageHeader title="Partenaires" actionHref="/partenaires/nouveau" actionLabel="Ajouter" />
      <ul className="divide-y divide-[var(--line)] border border-[var(--line)]">
        {rows.map((row) => (
          <li key={row.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p>{row.name}</p>
              <p className="text-sm text-mist">
                {row.city} · {row.region}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href={`/partenaires/${row.id}`} className="btn-ghost btn">
                Modifier
              </Link>
              <DeleteButton action={deletePartnerAction} id={row.id} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
