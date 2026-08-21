import { env } from "@/lib/env";
import { put } from "@vercel/blob";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";

export const runtime = "nodejs";

const MAX_BYTES = 8 * 1024 * 1024;
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function POST(request: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
    }

    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Aucun fichier." }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Image trop lourde (max. 8 Mo)." }, { status: 400 });
    }
    const ext = TYPES[file.type];
    if (!ext) {
      return NextResponse.json({ error: "Formats acceptés : JPG, PNG, WebP, GIF." }, { status: 400 });
    }

    const name = `antonio/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const token = env("BLOB_READ_WRITE_TOKEN");

    if (token || process.env.VERCEL) {
      if (!token) {
        return NextResponse.json(
          {
            error:
              "Stockage images non configuré. Ajoute BLOB_READ_WRITE_TOKEN (Vercel Blob) puis redéploie.",
          },
          { status: 503 },
        );
      }
      const blob = await put(name, file, {
        access: "public",
        token,
        contentType: file.type,
        addRandomSuffix: false,
      });
      return NextResponse.json({ url: blob.url });
    }

    const localName = path.basename(name);
    const dir = path.join(process.cwd(), "public", "uploads");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, localName), Buffer.from(await file.arrayBuffer()));
    const origin = (env("NEXT_PUBLIC_CMS_URL") || new URL(request.url).origin).replace(/\/$/, "");
    return NextResponse.json({ url: `${origin}/uploads/${localName}` });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Échec de l’envoi.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
