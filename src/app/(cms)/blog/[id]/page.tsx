import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db, ensureSchema } from "@/db";
import { blogPosts } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { saveBlogAction } from "@/lib/actions";
import { I18nFields, PageHeader } from "@/components/ui";
import { SaveForm } from "@/components/save-form";

export default async function BlogEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await ensureSchema();
  const isNew = id === "nouveau";
  const [row] = isNew ? [] : await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  if (!isNew && !row) notFound();
  const title = row ? parseMsg(row.titleJson) : parseMsg("{}");
  const excerpt = row ? parseMsg(row.excerptJson) : parseMsg("{}");
  const body = row ? parseMsg(row.bodyJson) : parseMsg("{}");

  return (
    <>
      <PageHeader title={isNew ? "Nouvel article" : "Modifier l’article"} />
      <SaveForm action={saveBlogAction}>
        {row ? <input type="hidden" name="id" value={row.id} /> : null}
        <I18nFields name="title" label="Titre" defaultFr={title.fr} defaultEn={title.en} />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="field">
            <label htmlFor="slug">Slug URL</label>
            <input id="slug" name="slug" defaultValue={row?.slug} placeholder="auto si vide" />
          </div>
          <div className="field">
            <label htmlFor="author">Auteur</label>
            <input id="author" name="author" defaultValue={row?.author ?? "Antonio"} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="cover">Image de couverture (URL)</label>
          <input id="cover" name="cover" defaultValue={row?.cover} />
        </div>
        <I18nFields name="excerpt" label="Chapô" defaultFr={excerpt.fr} defaultEn={excerpt.en} textarea />
        <I18nFields name="body" label="Article" defaultFr={body.fr} defaultEn={body.en} textarea />
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" name="published" defaultChecked={row?.published ?? false} />
          Publier sur le site
        </label>
      </SaveForm>
    </>
  );
}
