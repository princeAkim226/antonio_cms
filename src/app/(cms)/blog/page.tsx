import Link from "next/link";
import { desc } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { blogPosts } from "@/db/schema";
import { parseMsg } from "@/lib/content";
import { deleteBlogAction } from "@/lib/actions";
import { DeleteButton, PageHeader } from "@/components/ui";

export default async function BlogListPage() {
  await ensureSchema();
  const rows = await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));

  return (
    <>
      <PageHeader title="Blog" actionHref="/blog/nouveau" actionLabel="Nouvel article" />
      <div className="divide-y divide-[var(--line)] border border-[var(--line)]">
        {rows.map((row) => (
          <div key={row.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div>
              <p className="text-lg">{parseMsg(row.titleJson).fr}</p>
              <p className="text-sm text-mist">
                {row.published ? "Publié" : "Brouillon"} · {row.slug}
              </p>
            </div>
            <div className="flex gap-3">
              <Link href={`/blog/${row.id}`} className="btn-ghost btn">
                Modifier
              </Link>
              <DeleteButton action={deleteBlogAction} id={row.id} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
