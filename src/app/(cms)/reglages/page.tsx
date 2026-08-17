import { eq } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { siteSettings } from "@/db/schema";
import { saveSettingsAction } from "@/lib/actions";
import { PageHeader } from "@/components/ui";
import { SaveForm } from "@/components/save-form";

type Office = { city: string; region: string };
type Social = { id: string; href: string };

export default async function SettingsPage() {
  await ensureSchema();
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.id, "main")).limit(1);
  const offices = (JSON.parse(row?.officesJson || "[]") as Office[]) ?? [];
  const socials = (JSON.parse(row?.socialsJson || "[]") as Social[]) ?? [];
  const href = (id: string) => socials.find((s) => s.id === id)?.href ?? "";

  return (
    <>
      <PageHeader title="Réglages du site" />
      <SaveForm action={saveSettingsAction}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="field">
            <label>Téléphone</label>
            <input name="phone" defaultValue={row?.phone} />
          </div>
          <div className="field">
            <label>E-mail</label>
            <input name="email" type="email" defaultValue={row?.email} />
          </div>
          <div className="field">
            <label>Bureau 1 · ville</label>
            <input name="office1_city" defaultValue={offices[0]?.city} />
          </div>
          <div className="field">
            <label>Bureau 1 · région</label>
            <input name="office1_region" defaultValue={offices[0]?.region} />
          </div>
          <div className="field">
            <label>Bureau 2 · ville</label>
            <input name="office2_city" defaultValue={offices[1]?.city} />
          </div>
          <div className="field">
            <label>Bureau 2 · région</label>
            <input name="office2_region" defaultValue={offices[1]?.region} />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {["youtube", "facebook", "tiktok", "instagram", "x"].map((id) => (
            <div className="field" key={id}>
              <label>{id}</label>
              <input name={`social_${id}`} defaultValue={href(id)} />
            </div>
          ))}
        </div>
      </SaveForm>
    </>
  );
}
