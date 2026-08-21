import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  username: text("username").notNull().unique(),
  displayName: text("display_name").notNull(),
  passwordHash: text("password_hash").notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at")
    .notNull()
    .default(sql`(datetime('now'))`),
});

export const siteMeta = sqliteTable("site_meta", {
  id: integer("id").primaryKey(),
  version: integer("version").notNull(),
  seeded: integer("seeded", { mode: "boolean" }).notNull().default(false),
});

export const siteSettings = sqliteTable("site_settings", {
  id: text("id").primaryKey(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  officesJson: text("offices_json").notNull(),
  socialsJson: text("socials_json").notNull(),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`(datetime('now'))`),
});

export const staff = sqliteTable("staff", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  office: text("office").notNull(),
  photo: text("photo").notNull(),
  roleJson: text("role_json").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const players = sqliteTable("players", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  age: integer("age").notNull(),
  positionJson: text("position_json").notNull(),
  nationalityJson: text("nationality_json").notNull(),
  bioJson: text("bio_json").notNull(),
  photo: text("photo").notNull(),
  sport: text("sport").notNull(),
  videoId: text("video_id"),
  academyGroup: text("academy_group"),
  isTalent: integer("is_talent", { mode: "boolean" }).notNull().default(false),
  isContracted: integer("is_contracted", { mode: "boolean" }).notNull().default(false),
  contractYear: integer("contract_year"),
  contractYears: text("contract_years"),
  salary: text("salary"),
  marketValue: text("market_value"),
  club: text("club"),
  freeAgentGroup: text("free_agent_group"),
  remarks: text("remarks"),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const partners = sqliteTable("partners", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  region: text("region").notNull(),
  city: text("city").notNull(),
  photo: text("photo").notNull(),
  document: text("document").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const gallery = sqliteTable("gallery", {
  id: text("id").primaryKey(),
  kind: text("kind").notNull(),
  topic: text("topic").notNull(),
  titleJson: text("title_json").notNull(),
  image: text("image").notNull(),
  videoId: text("video_id"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const camps = sqliteTable("camps", {
  id: text("id").primaryKey(),
  upcoming: integer("upcoming", { mode: "boolean" }).notNull().default(false),
  titleJson: text("title_json").notNull(),
  placeJson: text("place_json").notNull(),
  datesJson: text("dates_json").notNull(),
  summaryJson: text("summary_json").notNull(),
  image: text("image").notNull(),
  videoId: text("video_id"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const blogPosts = sqliteTable("blog_posts", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleJson: text("title_json").notNull(),
  excerptJson: text("excerpt_json").notNull(),
  bodyJson: text("body_json").notNull(),
  cover: text("cover").notNull(),
  author: text("author").notNull(),
  published: integer("published", { mode: "boolean" }).notNull().default(false),
  publishedAt: text("published_at"),
  createdAt: text("created_at")
    .notNull()
    .default(sql`(datetime('now'))`),
  updatedAt: text("updated_at")
    .notNull()
    .default(sql`(datetime('now'))`),
});

export type User = typeof users.$inferSelect;
export type SiteSettings = typeof siteSettings.$inferSelect;
export type StaffRow = typeof staff.$inferSelect;
export type PlayerRow = typeof players.$inferSelect;
export type PartnerRow = typeof partners.$inferSelect;
export type GalleryRow = typeof gallery.$inferSelect;
export type CampRow = typeof camps.$inferSelect;
export type BlogPostRow = typeof blogPosts.$inferSelect;
