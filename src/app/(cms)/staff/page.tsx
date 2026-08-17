import Link from "next/link";
import { asc } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { staff } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { deleteStaffAction } from "@/lib/actions";
import { DeleteButton, PageHeader } from "@/components/ui";

export default async function StaffPage() {
  await ensureSchema();
  const rows = await db.select().from(staff).orderBy(asc(staff.sortOrder));

  return (
    <>
      <PageHeader title="Staff" actionHref="/staff/nouveau" actionLabel="Ajouter" />
      <ul className="divide-y divide-[var(--line)] border border-[var(--line)]">
        {rows.map((row) => (
          <li key={row.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p>{row.name}</p>
              <p className="text-sm text-mist">
                {parseMsg(row.roleJson).fr} · {row.office}
              </p>
            </div>
            <div className="flex gap-2">
              <Link href={`/staff/${row.id}`} className="btn-ghost btn">
                Modifier
              </Link>
              <DeleteButton action={deleteStaffAction} id={row.id} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
