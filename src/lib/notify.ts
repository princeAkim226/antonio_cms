export async function notifyPublicSite() {
  const base = process.env.PUBLIC_SITE_URL?.replace(/\/$/, "");
  const secret = process.env.REVALIDATE_SECRET?.trim();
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
