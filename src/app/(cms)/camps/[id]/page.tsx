import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db, ensureSchema } from "@/db";
import { camps } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { saveCampAction } from "@/lib/actions";
import { I18nFields, PageHeader } from "@/components/ui";
import { SaveForm } from "@/components/save-form";

export default async function CampEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await ensureSchema();
  const isNew = id === "nouveau";
  const [row] = isNew ? [] : await db.select().from(camps).where(eq(camps.id, id)).limit(1);
  if (!isNew && !row) notFound();

  return (
    <>
      <PageHeader title={isNew ? "Nouveau camp" : parseMsg(row?.titleJson).fr} />
      <SaveForm action={saveCampAction}>
        {row ? <input type="hidden" name="id" value={row.id} /> : null}
        <I18nFields name="title" label="Titre" defaultFr={parseMsg(row?.titleJson).fr} defaultEn={parseMsg(row?.titleJson).en} />
        <I18nFields name="place" label="Lieu" defaultFr={parseMsg(row?.placeJson).fr} defaultEn={parseMsg(row?.placeJson).en} />
        <I18nFields name="dates" label="Dates" defaultFr={parseMsg(row?.datesJson).fr} defaultEn={parseMsg(row?.datesJson).en} />
        <I18nFields name="summary" label="Résumé" defaultFr={parseMsg(row?.summaryJson).fr} defaultEn={parseMsg(row?.summaryJson).en} textarea />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="field">
            <label>Image (URL)</label>
            <input name="image" defaultValue={row?.image} />
          </div>
          <div className="field">
            <label>YouTube id</label>
            <input name="videoId" defaultValue={row?.videoId ?? ""} />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="upcoming" defaultChecked={row?.upcoming} />
          Nouveau camp (à la une)
        </label>
      </SaveForm>
    </>
  );
}
