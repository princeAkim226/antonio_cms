import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db, ensureSchema } from "@/db";
import { staff } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { saveStaffAction } from "@/lib/actions";
import { I18nFields, PageHeader } from "@/components/ui";
import { SaveForm } from "@/components/save-form";

export default async function StaffEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await ensureSchema();
  const isNew = id === "nouveau";
  const [row] = isNew ? [] : await db.select().from(staff).where(eq(staff.id, id)).limit(1);
  if (!isNew && !row) notFound();
  const role = parseMsg(row?.roleJson);

  return (
    <>
      <PageHeader title={isNew ? "Nouveau membre" : row?.name || "Staff"} />
      <SaveForm action={saveStaffAction}>
        {row ? <input type="hidden" name="id" value={row.id} /> : null}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="field">
            <label>Nom</label>
            <input name="name" defaultValue={row?.name} required />
          </div>
          <div className="field">
            <label>Bureau</label>
            <input name="office" defaultValue={row?.office} />
          </div>
          <div className="field">
            <label>Photo (URL)</label>
            <input name="photo" defaultValue={row?.photo} />
          </div>
          <div className="field">
            <label>Ordre</label>
            <input name="sortOrder" type="number" defaultValue={row?.sortOrder ?? 0} />
          </div>
        </div>
        <I18nFields name="role" label="Fonction" defaultFr={role.fr} defaultEn={role.en} />
      </SaveForm>
    </>
  );
}
