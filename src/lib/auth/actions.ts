"use server";

import { and, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { env } from "@/lib/env";
import { db, ensureSchema } from "@/db";
import { users } from "@/db/schema";
import { verifyPasswordHash } from "./password";
import { clearSessionCookie, setSessionCookie } from "./session";

export type AuthState = { error?: string };

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const username = String(formData.get("username") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!username || !password) return { error: "Identifiant et mot de passe requis." };

  try {
    if (!env("AUTH_SECRET")) {
      return {
        error:
          "AUTH_SECRET manquant sur Vercel. Ajoute-le dans Settings → Environment Variables, puis redéploie.",
      };
    }
    await ensureSchema();
    const [user] = await db
      .select()
      .from(users)
      .where(and(eq(users.username, username), eq(users.active, true)))
      .limit(1);
    if (!user || !(await verifyPasswordHash(password, user.passwordHash))) {
      return { error: "Identifiant ou mot de passe incorrect." };
    }
    await setSessionCookie(user.id);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Erreur d'authentification." };
  }
  redirect("/");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/login");
}
