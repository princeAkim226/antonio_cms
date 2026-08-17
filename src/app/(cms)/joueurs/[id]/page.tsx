import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db, ensureSchema } from "@/db";
import { players } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { savePlayerAction } from "@/lib/actions";
import { I18nFields, PageHeader } from "@/components/ui";
import { SaveForm } from "@/components/save-form";

export default async function PlayerEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await ensureSchema();
  const isNew = id === "nouveau";
  const [row] = isNew ? [] : await db.select().from(players).where(eq(players.id, id)).limit(1);
  if (!isNew && !row) notFound();
  const position = parseMsg(row?.positionJson);
  const nationality = parseMsg(row?.nationalityJson);
  const bio = parseMsg(row?.bioJson);

  return (
    <>
      <PageHeader title={isNew ? "Nouveau joueur" : `${row?.firstName} ${row?.lastName}`} />
      <SaveForm action={savePlayerAction}>
        {row ? <input type="hidden" name="id" value={row.id} /> : null}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="field">
            <label>Prénom</label>
            <input name="firstName" defaultValue={row?.firstName} required />
          </div>
          <div className="field">
            <label>Nom</label>
            <input name="lastName" defaultValue={row?.lastName} required />
          </div>
          <div className="field">
            <label>Âge</label>
            <input name="age" type="number" defaultValue={row?.age ?? 18} />
          </div>
          <div className="field">
            <label>Slug</label>
            <input name="slug" defaultValue={row?.slug} placeholder="auto si vide" />
          </div>
          <div className="field">
            <label>Sport</label>
            <select name="sport" defaultValue={row?.sport ?? "football"}>
              <option value="football">Football</option>
              <option value="basketball">Basket</option>
              <option value="boxing">Boxe</option>
              <option value="athletics">Athlétisme</option>
            </select>
          </div>
          <div className="field">
            <label>Photo (URL)</label>
            <input name="photo" defaultValue={row?.photo} />
          </div>
          <div className="field">
            <label>Vidéo YouTube (id)</label>
            <input name="videoId" defaultValue={row?.videoId ?? ""} />
          </div>
          <div className="field">
            <label>Académie</label>
            <select name="academyGroup" defaultValue={row?.academyGroup ?? ""}>
              <option value="">—</option>
              <option value="u8-10">U8–U10</option>
              <option value="u10-14">U10–U14</option>
              <option value="u14-20">U14–U20</option>
            </select>
          </div>
          <div className="field">
            <label>Free agent · poste</label>
            <select name="freeAgentGroup" defaultValue={row?.freeAgentGroup ?? ""}>
              <option value="">—</option>
              <option value="gk">Gardien</option>
              <option value="def">Défenseur</option>
              <option value="mid">Milieu</option>
              <option value="cam">Milieu offensif</option>
              <option value="st">Attaquant</option>
            </select>
          </div>
          <div className="field">
            <label>Club (contrat)</label>
            <input name="club" defaultValue={row?.club ?? ""} />
          </div>
          <div className="field">
            <label>Année de contrat</label>
            <input name="contractYear" type="number" defaultValue={row?.contractYear ?? ""} />
          </div>
          <div className="field">
            <label>Salaire</label>
            <input name="salary" defaultValue={row?.salary ?? ""} />
          </div>
          <div className="field">
            <label>Valeur marchande</label>
            <input name="marketValue" defaultValue={row?.marketValue ?? ""} />
          </div>
        </div>
        <I18nFields name="position" label="Poste" defaultFr={position.fr} defaultEn={position.en} />
        <I18nFields name="nationality" label="Nationalité" defaultFr={nationality.fr} defaultEn={nationality.en} />
        <I18nFields name="bio" label="Bio" defaultFr={bio.fr} defaultEn={bio.en} textarea />
        <div className="flex flex-wrap gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="isTalent" defaultChecked={row?.isTalent} />
            Talent
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="published" defaultChecked={row?.published ?? true} />
            Visible sur le site
          </label>
        </div>
      </SaveForm>
    </>
  );
}
