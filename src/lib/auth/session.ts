import { cookies } from "next/headers";
import { cache } from "react";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, ensureSchema } from "@/db";
import { users, type User } from "@/db/schema";
import { COOKIE_NAME, SESSION_TTL_MS, createSessionToken, verifySessionToken } from "./token";

export async function setSessionCookie(userId: string) {
  const store = await cookies();
  store.set(COOKIE_NAME, await createSessionToken(userId), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export const getSessionUser = cache(async (): Promise<User | null> => {
  try {
    await ensureSchema();
    const store = await cookies();
    const session = await verifySessionToken(store.get(COOKIE_NAME)?.value);
    if (!session) return null;
    const [user] = await db.select().from(users).where(eq(users.id, session.userId)).limit(1);
    if (!user?.active) return null;
    return user;
  } catch {
    return null;
  }
});

export async function requireUser(): Promise<User> {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  return user;
}
