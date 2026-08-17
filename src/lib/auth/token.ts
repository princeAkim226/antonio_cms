import { env } from "@/lib/env";

export const COOKIE_NAME = "antonio_cms_session";
export const SESSION_TTL_MS = 1000 * 60 * 60 * 12;

export type SessionPayload = { userId: string; expiresAt: number };

function getAuthSecret() {
  const secret = env("AUTH_SECRET");
  if (!secret) {
    throw new Error("AUTH_SECRET manquant. Définis-le dans .env.local");
  }
  return secret;
}

function toHex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

async function sign(payload: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getAuthSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return toHex(signature);
}

export async function createSessionToken(userId: string) {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `u:${userId}:${expiresAt}`;
  return `${payload}.${await sign(payload)}`;
}

export async function verifySessionToken(token?: string | null): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    if (!safeEqual(await sign(payload), signature)) return null;
    const parts = payload.split(":");
    if (parts[0] !== "u" || parts.length !== 3) return null;
    const userId = parts[1];
    const expiresAt = Number(parts[2]);
    if (!userId || !Number.isFinite(expiresAt) || Date.now() > expiresAt) return null;
    return { userId, expiresAt };
  } catch {
    return null;
  }
}
