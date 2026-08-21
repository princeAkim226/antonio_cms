import { env } from "@/lib/env";
import { eq } from "drizzle-orm";
import { db } from "./client";
import {
  blogPosts,
  camps,
  gallery,
  partners,
  players,
  siteMeta,
  siteSettings,
  staff,
  users,
} from "./schema";
import { stringifyMsg, createId, msgFromFr } from "@/lib/content";
import { hashPassword } from "@/lib/auth/password";
import {
  camps as demoCamps,
  gallery as demoGallery,
  partners as demoPartners,
  players as demoPlayers,
  site as demoSite,
  staff as demoStaff,
} from "./demo-content";

export async function seedDatabase() {
  const username = (env("ADMIN_USERNAME") || "admin").toLowerCase();
  const password = env("APP_PASSWORD") || "antonio";
  const existing = await db.select({ id: users.id }).from(users).limit(1);
  if (existing.length === 0) {
    await db.insert(users).values({
      id: createId("user"),
      username,
      displayName: "Antonio",
      passwordHash: await hashPassword(password),
      active: true,
    });
  }

  await db
    .insert(siteSettings)
    .values({
      id: "main",
      phone: demoSite.phone,
      email: demoSite.email,
      officesJson: JSON.stringify(demoSite.offices),
      socialsJson: JSON.stringify(demoSite.socials),
    })
    .onConflictDoNothing();

  const staffCount = await db.select({ id: staff.id }).from(staff).limit(1);
  if (staffCount.length === 0) {
    await db.insert(staff).values(
      demoStaff.map((member, index) => ({
        id: member.id,
        name: member.name,
        office: member.office,
        photo: member.photo,
        roleJson: stringifyMsg(member.role),
        sortOrder: index,
      })),
    );
  }

  const playerCount = await db.select({ id: players.id }).from(players).limit(1);
  if (playerCount.length === 0) {
    await db.insert(players).values(
      demoPlayers.map((player, index) => ({
        id: player.slug,
        slug: player.slug,
        firstName: player.firstName,
        lastName: player.lastName,
        age: player.age,
        positionJson: stringifyMsg(player.position),
        nationalityJson: stringifyMsg(player.nationality),
        bioJson: stringifyMsg(player.bio),
        photo: player.photo,
        sport: player.sport,
        videoId: player.videoId ?? null,
        academyGroup: player.academyGroup ?? null,
        isTalent: Boolean(player.talent),
        isContracted: Boolean(player.contracted),
        contractYear: null,
        contractYears: player.contracted?.years ?? null,
        salary: player.contracted?.salary ?? null,
        marketValue: player.contracted?.marketValue ?? null,
        club: player.club ?? null,
        freeAgentGroup: player.freeAgentGroup ?? null,
        remarks: player.remarks ?? null,
        published: true,
        sortOrder: index,
      })),
    );
  }

  const partnerCount = await db.select({ id: partners.id }).from(partners).limit(1);
  if (partnerCount.length === 0) {
    await db.insert(partners).values(
      demoPartners.map((partner, index) => ({
        id: partner.slug,
        slug: partner.slug,
        name: partner.name,
        region: partner.region,
        city: partner.city,
        photo: partner.photo,
        document: partner.document,
        sortOrder: index,
      })),
    );
  }

  const galleryCount = await db.select({ id: gallery.id }).from(gallery).limit(1);
  if (galleryCount.length === 0) {
    await db.insert(gallery).values(
      demoGallery.map((item, index) => ({
        id: item.id,
        kind: item.kind,
        topic: item.topic,
        titleJson: stringifyMsg(item.title),
        image: item.image,
        videoId: item.videoId ?? null,
        sortOrder: index,
      })),
    );
  }

  const campCount = await db.select({ id: camps.id }).from(camps).limit(1);
  if (campCount.length === 0) {
    await db.insert(camps).values(
      demoCamps.map((camp, index) => ({
        id: camp.id,
        upcoming: Boolean(camp.upcoming),
        titleJson: stringifyMsg(camp.title),
        placeJson: stringifyMsg(camp.place),
        datesJson: stringifyMsg(camp.dates),
        summaryJson: stringifyMsg(camp.summary),
        image: camp.image,
        videoId: camp.videoId ?? null,
        sortOrder: index,
      })),
    );
  }

  const blogCount = await db.select({ id: blogPosts.id }).from(blogPosts).limit(1);
  if (blogCount.length === 0) {
    await db.insert(blogPosts).values([
      {
        id: createId("blog"),
        slug: "ouverture-miami-summer-camp-2026",
        titleJson: stringifyMsg(
          msgFromFr(
            "Ouverture des pré-inscriptions : Miami Summer Camp 2026",
            "Pre-registration opens: Miami Summer Camp 2026",
          ),
        ),
        excerptJson: stringifyMsg(
          msgFromFr(
            "Places limitées pour un programme mixte football et athlétisme, encadré par le staff Antonio.",
            "Limited places for a mixed football and athletics programme, led by Antonio staff.",
          ),
        ),
        bodyJson: stringifyMsg(
          msgFromFr(
            "Le Summer Camp Antonio revient à Miami du 6 au 20 juillet 2026.\n\nLe programme combine travail technique, préparation physique et sessions vidéo. Des clubs partenaires européens et américains seront présents pour observer les profils U14–U20.\n\nLes pré-inscriptions se font par e-mail. Les dossiers sont traités dans l’ordre d’arrivée.",
            "Antonio Summer Camp returns to Miami from 6 to 20 July 2026.\n\nThe programme combines technical work, athletic prep and video sessions. European and American partner clubs will attend to observe U14–U20 profiles.\n\nPre-registration is by email. Applications are processed in order of arrival.",
          ),
        ),
        cover:
          "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=80",
        author: "Antonio",
        published: true,
        publishedAt: new Date().toISOString(),
      },
      {
        id: createId("blog"),
        slug: "nouveaux-talents-academie-dakar",
        titleJson: stringifyMsg(
          msgFromFr(
            "Nouveaux profils à l’académie de Dakar",
            "New profiles at the Dakar academy",
          ),
        ),
        excerptJson: stringifyMsg(
          msgFromFr(
            "Trois jeunes de l’académie intègrent la vitrine Talents, avec vidéos et suivi individualisé.",
            "Three academy players join the Talents showcase, with videos and individual follow-up.",
          ),
        ),
        bodyJson: stringifyMsg(
          msgFromFr(
            "L’académie Antonio à Dakar poursuit sa montée en puissance.\n\nCette saison, plusieurs joueurs U10–U20 ont été ajoutés à la section Talents. Chaque profil comprend photo, poste, nationalité et extraits vidéo, afin de faciliter le travail des recruteurs partenaires.\n\nLes familles peuvent demander un rendez-vous confidentiel via la page Contact.",
            "The Antonio academy in Dakar continues to grow.\n\nThis season, several U10–U20 players have been added to Talents. Each profile includes photo, position, nationality and video clips, to support partner scouts.\n\nFamilies can request a confidential meeting via the Contact page.",
          ),
        ),
        cover:
          "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1600&q=80",
        author: "Karim Diallo",
        published: true,
        publishedAt: new Date().toISOString(),
      },
    ]);
  }

  await db
    .update(siteMeta)
    .set({ seeded: true, version: 1 })
    .where(eq(siteMeta.id, 1));
}
