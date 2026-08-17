import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db, ensureSchema } from "@/db";
import { gallery } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { saveGalleryAction } from "@/lib/actions";
import { I18nFields, PageHeader } from "@/components/ui";
import { SaveForm } from "@/components/save-form";

export default async function GalleryEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await ensureSchema();
  const isNew = id === "nouveau";
  const [row] = isNew ? [] : await db.select().from(gallery).where(eq(gallery.id, id)).limit(1);
  if (!isNew && !row) notFound();
  const title = parseMsg(row?.titleJson);

  return (
    <>
      <PageHeader title={isNew ? "Nouveau média" : "Modifier le média"} />
      <SaveForm action={saveGalleryAction}>
        {row ? <input type="hidden" name="id" value={row.id} /> : null}
        <I18nFields name="title" label="Titre" defaultFr={title.fr} defaultEn={title.en} />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="field">
            <label>Type</label>
            <select name="kind" defaultValue={row?.kind ?? "photo"}>
              <option value="photo">Photo</option>
              <option value="video">Vidéo</option>
            </select>
          </div>
          <div className="field">
            <label>Sujet</label>
            <select name="topic" defaultValue={row?.topic ?? "training"}>
              <option value="training">Entraînement</option>
              <option value="match">Match</option>
            </select>
          </div>
          <div className="field">
            <label>Image (URL)</label>
            <input name="image" defaultValue={row?.image} />
          </div>
          <div className="field">
            <label>YouTube id</label>
            <input name="videoId" defaultValue={row?.videoId ?? ""} />
          </div>
        </div>
      </SaveForm>
    </>
  );
}
