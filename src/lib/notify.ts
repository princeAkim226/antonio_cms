import { env } from "@/lib/env";

export async function notifyPublicSite() {
  const base = env("PUBLIC_SITE_URL").replace(/\/$/, "");
  const secret = env("REVALIDATE_SECRET");
  if (!base || !secret) return;
  try {
    await fetch(`${base}/api/revalidate`, {
      method: "POST",
      headers: { "x-revalidate-secret": secret },
    });
  } catch {
    // le site public peut être éteint en local
  }
}
