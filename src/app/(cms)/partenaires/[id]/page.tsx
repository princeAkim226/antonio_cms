import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db, ensureSchema } from "@/db";
import { partners } from "@/db/schema";
import { savePartnerAction } from "@/lib/actions";
import { PageHeader } from "@/components/ui";
import { SaveForm } from "@/components/save-form";

export default async function PartnerEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await ensureSchema();
  const isNew = id === "nouveau";
  const [row] = isNew ? [] : await db.select().from(partners).where(eq(partners.id, id)).limit(1);
  if (!isNew && !row) notFound();

  return (
    <>
      <PageHeader title={isNew ? "Nouveau partenaire" : row?.name || "Partenaire"} />
      <SaveForm action={savePartnerAction}>
        {row ? <input type="hidden" name="id" value={row.id} /> : null}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="field">
            <label>Nom</label>
            <input name="name" defaultValue={row?.name} required />
          </div>
          <div className="field">
            <label>Ville</label>
            <input name="city" defaultValue={row?.city} />
          </div>
          <div className="field">
            <label>Région</label>
            <select name="region" defaultValue={row?.region ?? "europe"}>
              <option value="europe">Europe</option>
              <option value="asia">Asie</option>
              <option value="america">Amérique</option>
              <option value="africa">Afrique</option>
            </select>
          </div>
          <div className="field">
            <label>Photo (URL)</label>
            <input name="photo" defaultValue={row?.photo} />
          </div>
          <div className="field">
            <label>Document (URL)</label>
            <input name="document" defaultValue={row?.document} />
          </div>
          <div className="field">
            <label>Slug</label>
            <input name="slug" defaultValue={row?.slug} />
          </div>
        </div>
      </SaveForm>
    </>
  );
}
