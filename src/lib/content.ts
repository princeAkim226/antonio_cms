export const locales = ["fr", "en", "es", "de", "pt", "ar"] as const;
export type Locale = (typeof locales)[number];
export type Msg = { readonly [K in Locale]: string };

export function emptyMsg(): Msg {
  return { fr: "", en: "", es: "", de: "", pt: "", ar: "" };
}

export function msgFromFr(fr: string, en = fr): Msg {
  return { fr, en, es: en, de: en, pt: en, ar: fr };
}

export function parseMsg(raw: string | null | undefined): Msg {
  try {
    const parsed = JSON.parse(raw || "{}") as Partial<Msg>;
    const fr = parsed.fr ?? "";
    return {
      fr,
      en: parsed.en || fr,
      es: parsed.es || parsed.en || fr,
      de: parsed.de || parsed.en || fr,
      pt: parsed.pt || parsed.en || fr,
      ar: parsed.ar || fr,
    };
  } catch {
    return emptyMsg();
  }
}

export function stringifyMsg(msg: Msg) {
  return JSON.stringify(msg);
}

export function t(msg: Msg, locale: Locale) {
  return msg[locale] || msg.fr || "";
}

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export function createId(prefix = "id") {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
}
