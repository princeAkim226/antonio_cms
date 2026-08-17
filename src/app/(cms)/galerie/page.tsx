import Link from "next/link";
import { asc } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { gallery } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { deleteGalleryAction } from "@/lib/actions";
import { DeleteButton, PageHeader } from "@/components/ui";

export default async function GalleryPage() {
  await ensureSchema();
  const rows = await db.select().from(gallery).orderBy(asc(gallery.sortOrder));

  return (
    <>
      <PageHeader title="Galerie" actionHref="/galerie/nouveau" actionLabel="Ajouter" />
      <ul className="divide-y divide-[var(--line)] border border-[var(--line)]">
        {rows.map((row) => (
          <li key={row.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p>{parseMsg(row.titleJson).fr}</p>
              <p className="text-sm text-mist">
                {row.kind} · {row.topic}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href={`/galerie/${row.id}`} className="btn-ghost btn">
                Modifier
              </Link>
              <DeleteButton action={deleteGalleryAction} id={row.id} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
