"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, ensureSchema } from "@/db";
import {
  blogPosts,
  camps,
  gallery,
  partners,
  players,
  siteSettings,
  staff,
} from "@/db/schema";
import { requireUser } from "@/lib/auth/session";
import { createId, msgFromFr, slugify, stringifyMsg } from "@/lib/content";
import { notifyPublicSite } from "@/lib/notify";

export type ActionState = { error?: string; success?: string };

async function afterChange() {
  revalidatePath("/", "layout");
  await notifyPublicSite();
}

function str(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

function msg(form: FormData, key: string) {
  return stringifyMsg(msgFromFr(str(form, `${key}_fr`), str(form, `${key}_en`) || str(form, `${key}_fr`)));
}

export async function saveSettingsAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireUser();
  await ensureSchema();
  const offices = [
    { city: str(form, "office1_city"), region: str(form, "office1_region") },
    { city: str(form, "office2_city"), region: str(form, "office2_region") },
  ].filter((o) => o.city);
  const socials = ["youtube", "facebook", "tiktok", "instagram", "x"].map((id) => ({
    id,
    label: id === "x" ? "X" : id[0].toUpperCase() + id.slice(1),
    href: str(form, `social_${id}`),
  }));
  await db
    .insert(siteSettings)
    .values({
      id: "main",
      phone: str(form, "phone"),
      email: str(form, "email"),
      officesJson: JSON.stringify(offices),
      socialsJson: JSON.stringify(socials),
      updatedAt: new Date().toISOString(),
    })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: {
        phone: str(form, "phone"),
        email: str(form, "email"),
        officesJson: JSON.stringify(offices),
        socialsJson: JSON.stringify(socials),
        updatedAt: new Date().toISOString(),
      },
    });
  await afterChange();
  return { success: "Réglages enregistrés. Le site public se met à jour." };
}

export async function saveStaffAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireUser();
  await ensureSchema();
  const id = str(form, "id") || createId("staff");
  await db
    .insert(staff)
    .values({
      id,
      name: str(form, "name"),
      office: str(form, "office"),
      photo: str(form, "photo"),
      roleJson: msg(form, "role"),
      sortOrder: Number(str(form, "sortOrder") || 0),
    })
    .onConflictDoUpdate({
      target: staff.id,
      set: {
        name: str(form, "name"),
        office: str(form, "office"),
        photo: str(form, "photo"),
        roleJson: msg(form, "role"),
        sortOrder: Number(str(form, "sortOrder") || 0),
      },
    });
  await afterChange();
  redirect("/staff");
}

export async function deleteStaffAction(form: FormData) {
  await requireUser();
  await ensureSchema();
  await db.delete(staff).where(eq(staff.id, str(form, "id")));
  await afterChange();
}

export async function savePlayerAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireUser();
  await ensureSchema();
  const name = `${str(form, "firstName")} ${str(form, "lastName")}`;
  const id = str(form, "id") || createId("player");
  const slug = str(form, "slug") || slugify(name);
  if (!str(form, "firstName") || !str(form, "lastName")) {
    return { error: "Prénom et nom requis." };
  }
  const values = {
    id,
    slug,
    firstName: str(form, "firstName"),
    lastName: str(form, "lastName"),
    age: Number(str(form, "age") || 0),
    positionJson: msg(form, "position"),
    nationalityJson: msg(form, "nationality"),
    bioJson: msg(form, "bio"),
    photo: str(form, "photo"),
    sport: str(form, "sport") || "football",
    videoId: str(form, "videoId") || null,
    academyGroup: str(form, "academyGroup") || null,
    isTalent: str(form, "isTalent") === "on",
    isContracted: str(form, "isContracted") === "on",
    contractYear: null,
    contractYears: str(form, "contractYears") || null,
    salary: str(form, "salary") || null,
    marketValue: str(form, "marketValue") || null,
    club: str(form, "club") || null,
    freeAgentGroup: str(form, "freeAgentGroup") || null,
    remarks: str(form, "remarks") || null,
    published: str(form, "published") === "on",
    sortOrder: Number(str(form, "sortOrder") || 0),
  };
  await db.insert(players).values(values).onConflictDoUpdate({
    target: players.id,
    set: values,
  });
  await afterChange();
  redirect("/joueurs");
}

export async function deletePlayerAction(form: FormData) {
  await requireUser();
  await ensureSchema();
  await db.delete(players).where(eq(players.id, str(form, "id")));
  await afterChange();
}

export async function savePartnerAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireUser();
  await ensureSchema();
  const id = str(form, "id") || createId("partner");
  const name = str(form, "name");
  const values = {
    id,
    slug: str(form, "slug") || slugify(name),
    name,
    region: str(form, "region") || "europe",
    city: str(form, "city"),
    photo: str(form, "photo"),
    document: str(form, "document"),
    sortOrder: Number(str(form, "sortOrder") || 0),
  };
  await db.insert(partners).values(values).onConflictDoUpdate({
    target: partners.id,
    set: values,
  });
  await afterChange();
  redirect("/partenaires");
}

export async function deletePartnerAction(form: FormData) {
  await requireUser();
  await ensureSchema();
  await db.delete(partners).where(eq(partners.id, str(form, "id")));
  await afterChange();
}

export async function saveGalleryAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireUser();
  await ensureSchema();
  const id = str(form, "id") || createId("gallery");
  const values = {
    id,
    kind: str(form, "kind") || "photo",
    topic: str(form, "topic") || "training",
    titleJson: msg(form, "title"),
    image: str(form, "image"),
    videoId: str(form, "videoId") || null,
    sortOrder: Number(str(form, "sortOrder") || 0),
  };
  await db.insert(gallery).values(values).onConflictDoUpdate({
    target: gallery.id,
    set: values,
  });
  await afterChange();
  redirect("/galerie");
}

export async function deleteGalleryAction(form: FormData) {
  await requireUser();
  await ensureSchema();
  await db.delete(gallery).where(eq(gallery.id, str(form, "id")));
  await afterChange();
}

export async function saveCampAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireUser();
  await ensureSchema();
  const id = str(form, "id") || createId("camp");
  const values = {
    id,
    upcoming: str(form, "upcoming") === "on",
    titleJson: msg(form, "title"),
    placeJson: msg(form, "place"),
    datesJson: msg(form, "dates"),
    summaryJson: msg(form, "summary"),
    image: str(form, "image"),
    videoId: str(form, "videoId") || null,
    sortOrder: Number(str(form, "sortOrder") || 0),
  };
  await db.insert(camps).values(values).onConflictDoUpdate({
    target: camps.id,
    set: values,
  });
  await afterChange();
  redirect("/camps");
}

export async function deleteCampAction(form: FormData) {
  await requireUser();
  await ensureSchema();
  await db.delete(camps).where(eq(camps.id, str(form, "id")));
  await afterChange();
}

export async function saveBlogAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  await requireUser();
  await ensureSchema();
  const titleFr = str(form, "title_fr");
  if (!titleFr) return { error: "Titre requis." };
  const id = str(form, "id") || createId("blog");
  const published = str(form, "published") === "on";
  const values = {
    id,
    slug: str(form, "slug") || slugify(titleFr),
    titleJson: msg(form, "title"),
    excerptJson: msg(form, "excerpt"),
    bodyJson: msg(form, "body"),
    cover: str(form, "cover"),
    author: str(form, "author") || "Antonio",
    published,
    publishedAt: published ? str(form, "publishedAt") || new Date().toISOString() : null,
    updatedAt: new Date().toISOString(),
  };
  const existing = str(form, "id");
  if (existing) {
    await db.update(blogPosts).set(values).where(eq(blogPosts.id, id));
  } else {
    await db.insert(blogPosts).values({ ...values, createdAt: new Date().toISOString() });
  }
  await afterChange();
  redirect("/blog");
}

export async function deleteBlogAction(form: FormData) {
  await requireUser();
  await ensureSchema();
  await db.delete(blogPosts).where(eq(blogPosts.id, str(form, "id")));
  await afterChange();
}
