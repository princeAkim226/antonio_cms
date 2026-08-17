import Link from "next/link";
import { logoutAction } from "@/lib/auth/actions";
import { requireUser } from "@/lib/auth/session";

const links = [
  { href: "/", label: "Vue d’ensemble" },
  { href: "/blog", label: "Blog" },
  { href: "/joueurs", label: "Joueurs" },
  { href: "/staff", label: "Staff" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/galerie", label: "Galerie" },
  { href: "/camps", label: "Summer Camp" },
  { href: "/reglages", label: "Réglages" },
];

export default async function CmsLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="flex min-h-dvh">
      <aside className="hidden w-60 shrink-0 border-e border-[var(--line)] bg-ink-2 md:flex md:flex-col">
        <div className="border-b border-[var(--line)] px-5 py-6">
          <p className="text-[0.68rem] tracking-[0.28em] uppercase text-gold">Antonio</p>
          <p className="mt-1 text-2xl">CMS</p>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3 text-sm">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="px-3 py-2 text-mist hover:bg-ink-3 hover:text-ivory">
              {link.label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction} className="border-t border-[var(--line)] p-4">
          <p className="mb-3 text-xs text-mist">{user.displayName}</p>
          <button className="btn-ghost btn w-full" type="submit">
            Déconnexion
          </button>
        </form>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3 md:hidden">
          <p className="text-gold">Antonio CMS</p>
          <form action={logoutAction}>
            <button className="text-xs uppercase tracking-widest text-mist" type="submit">
              Sortir
            </button>
          </form>
        </header>
        <nav className="flex gap-3 overflow-x-auto border-b border-[var(--line)] px-4 py-3 text-xs uppercase tracking-widest text-mist md:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex-1 p-6 md:p-10">{children}</div>
      </div>
    </div>
  );
}
