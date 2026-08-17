import Link from "next/link";
import { count, eq } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { blogPosts, camps, gallery, partners, players, staff } from "@/db/schema";
import { PageHeader } from "@/components/ui";

export default async function DashboardPage() {
  await ensureSchema();
  const [p, s, b, g, c, pa] = await Promise.all([
    db.select({ n: count() }).from(players),
    db.select({ n: count() }).from(staff),
    db.select({ n: count() }).from(blogPosts),
    db.select({ n: count() }).from(gallery),
    db.select({ n: count() }).from(camps),
    db.select({ n: count() }).from(partners),
  ]);
  const publishedBlog = await db.select({ n: count() }).from(blogPosts).where(eq(blogPosts.published, true));

  const cards = [
    { href: "/joueurs", label: "Joueurs", value: p[0]?.n ?? 0 },
    { href: "/blog", label: "Articles blog", value: `${publishedBlog[0]?.n ?? 0} / ${b[0]?.n ?? 0}` },
    { href: "/staff", label: "Staff", value: s[0]?.n ?? 0 },
    { href: "/partenaires", label: "Partenaires", value: pa[0]?.n ?? 0 },
    { href: "/galerie", label: "Médias", value: g[0]?.n ?? 0 },
    { href: "/camps", label: "Camps", value: c[0]?.n ?? 0 },
  ];

  return (
    <>
      <PageHeader title="Vue d’ensemble" />
      <p className="mb-10 max-w-xl text-mist">
        Toute modification ici s’affiche sur le site public. En local, les deux apps partagent la même base SQLite.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="border border-[var(--line)] bg-ink-2 p-6 hover:border-gold">
            <p className="text-[0.68rem] tracking-[0.2em] uppercase text-gold">{card.label}</p>
            <p className="mt-3 text-4xl">{card.value}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
