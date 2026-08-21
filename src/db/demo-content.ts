import { t, type Msg, type Locale } from "@/lib/content";

export const site = {
  phone: "+221 33 824 00 00",
  phoneHref: "tel:+221338240000",
  email: "contact@antonio-sport.com",
  emailHref: "mailto:contact@antonio-sport.com",
  offices: [
    { city: "Dakar", region: "Africa" },
    { city: "Miami", region: "America" },
  ],
  socials: [
    { id: "youtube", label: "YouTube", href: "https://youtube.com" },
    { id: "facebook", label: "Facebook", href: "https://facebook.com" },
    { id: "tiktok", label: "TikTok", href: "https://tiktok.com" },
    { id: "instagram", label: "Instagram", href: "https://instagram.com" },
    { id: "x", label: "X", href: "https://x.com" },
  ],
} as const;

export type AcademyGroup = "u8-10" | "u10-14" | "u14-20" | "u20-23";
export type Region = "europe" | "asia" | "america" | "africa";
export type Sport = "football" | "basketball" | "boxing" | "athletics";
export type FreeAgentGroup = "gk" | "def" | "mid" | "cam" | "st";
export type GalleryKind = "photo" | "video";
export type GalleryTopic = "training" | "match";

export type StaffMember = {
  id: string;
  name: string;
  role: Msg;
  office: string;
  photo: string;
};

export type Player = {
  slug: string;
  firstName: string;
  lastName: string;
  age: number;
  position: Msg;
  nationality: Msg;
  photo: string;
  sport: Sport;
  bio: Msg;
  videoId?: string;
  academyGroup?: AcademyGroup;
  talent?: boolean;
  /** Club actuel (talent, académie ou sous contrat) */
  club?: string;
  contracted?: {
    years: string;
    salary: string;
    marketValue: string;
  };
  freeAgentGroup?: FreeAgentGroup;
  /** Remarque interne / CMS (free agents) */
  remarks?: string;
};

export type Partner = {
  slug: string;
  name: string;
  region: Region;
  city: string;
  photo: string;
  document: string;
};

export type GalleryItem = {
  id: string;
  kind: GalleryKind;
  topic: GalleryTopic;
  title: Msg;
  image: string;
  videoId?: string;
};

export type Camp = {
  id: string;
  upcoming?: boolean;
  title: Msg;
  place: Msg;
  dates: Msg;
  image: string;
  videoId?: string;
  summary: Msg;
};

const img = (id: string, extra = "") =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80${extra}`;

export const staff: StaffMember[] = [
  {
    id: "amadou-sy",
    name: "Amadou Sy",
    office: "Dakar",
    photo: img("photo-1560250097-0b93528c311a"),
    role: {
      fr: "Président & agent FIFA",
      en: "President & FIFA agent",
      es: "Presidente y agente FIFA",
      de: "Präsident & FIFA-Agent",
      pt: "Presidente e agente FIFA",
      ar: "الرئيس ووكيل فيفا",
    },
  },
  {
    id: "lucia-mora",
    name: "Lucía Mora",
    office: "Miami",
    photo: img("photo-1573496359142-b8d87734a5a2"),
    role: {
      fr: "Directrice juridique",
      en: "Head of legal",
      es: "Directora jurídica",
      de: "Leiterin Recht",
      pt: "Diretora jurídica",
      ar: "المديرة القانونية",
    },
  },
  {
    id: "karim-diallo",
    name: "Karim Diallo",
    office: "Dakar",
    photo: img("photo-1472099645785-5658abf4ff4e"),
    role: {
      fr: "Directeur de l’académie",
      en: "Academy director",
      es: "Director de la academia",
      de: "Akademie-Direktor",
      pt: "Diretor da academia",
      ar: "مدير الأكاديمية",
    },
  },
  {
    id: "elena-rossi",
    name: "Elena Rossi",
    office: "Miami",
    photo: img("photo-1580489944761-15a19d654956"),
    role: {
      fr: "Relations clubs · Amériques",
      en: "Club relations · Americas",
      es: "Relaciones con clubes · Américas",
      de: "Vereinsbeziehungen · Amerika",
      pt: "Relações com clubes · Américas",
      ar: "علاقات الأندية · الأمريكتان",
    },
  },
];

const bio = (fr: string, en: string): Msg => ({
  fr,
  en,
  es: en,
  de: en,
  pt: en,
  ar: en,
});

const pos = (fr: string, en: string): Msg => ({
  fr,
  en,
  es: en,
  de: en,
  pt: en,
  ar: en,
});

const nat = (fr: string, en: string): Msg => ({
  fr,
  en,
  es: en,
  de: en,
  pt: en,
  ar: en,
});

export const players: Player[] = [
  {
    slug: "ibrahima-ndiaye",
    firstName: "Ibrahima",
    lastName: "Ndiaye",
    age: 9,
    position: pos("Milieu", "Midfielder"),
    nationality: nat("Sénégal", "Senegal"),
    photo: img("photo-1517466787929-bc90951d0974"),
    sport: "football",
    academyGroup: "u8-10",
    bio: bio(
      "Gaucher technique, déjà à l’aise entre les lignes. Très bon premier contrôle.",
      "Left-footed technician, already comfortable between the lines. Excellent first touch.",
    ),
  },
  {
    slug: "maya-santos",
    firstName: "Maya",
    lastName: "Santos",
    age: 10,
    position: pos("Ailière", "Winger"),
    nationality: nat("Brésil / USA", "Brazil / USA"),
    photo: img("photo-1471295253337-3ceaaedca402"),
    sport: "football",
    academyGroup: "u8-10",
    bio: bio(
      "Percussion et vitesse. Formée entre São Paulo et Miami.",
      "Pace and 1v1 ability. Developed between São Paulo and Miami.",
    ),
  },
  {
    slug: "omar-fall",
    firstName: "Omar",
    lastName: "Fall",
    age: 8,
    position: pos("Gardien", "Goalkeeper"),
    nationality: nat("Sénégal", "Senegal"),
    photo: img("photo-1579952363873-27f3bade9f55"),
    sport: "football",
    academyGroup: "u8-10",
    bio: bio(
      "Réflexes vifs, déjà commandant de sa surface.",
      "Sharp reflexes, already commanding his box.",
    ),
  },
  {
    slug: "lucas-mendy",
    firstName: "Lucas",
    lastName: "Mendy",
    age: 13,
    position: pos("Défenseur central", "Centre-back"),
    nationality: nat("France / Sénégal", "France / Senegal"),
    photo: img("photo-1431324155629-1a6deb1dec8d"),
    sport: "football",
    academyGroup: "u10-14",
    talent: true,
    club: "Académie Antonio Dakar",
    videoId: "1d_4iil8v0A",
    bio: bio(
      "Lecture du jeu supérieure à son âge. Leadership naturel.",
      "Game reading beyond his years. Natural leader.",
    ),
  },
  {
    slug: "aisha-camara",
    firstName: "Aïsha",
    lastName: "Camara",
    age: 12,
    position: pos("Attaquante", "Striker"),
    nationality: nat("Guinée", "Guinea"),
    photo: img("photo-1517838277536-f5f99be501cd"),
    sport: "football",
    academyGroup: "u10-14",
    talent: true,
    club: "Académie Antonio Dakar",
    videoId: "K6Dyhp5bL-s",
    bio: bio(
      "Finition froide, appels dans la profondeur. Très suivi par les scouts.",
      "Cold finishing, runs in behind. Closely followed by scouts.",
    ),
  },
  {
    slug: "diego-alvarez",
    firstName: "Diego",
    lastName: "Álvarez",
    age: 14,
    position: pos("Arrière droit", "Right back"),
    nationality: nat("Argentine", "Argentina"),
    photo: img("photo-1574629810360-7efbbe195018"),
    sport: "football",
    academyGroup: "u10-14",
    bio: bio(
      "Montées offensives et centres tendus. Profil sud-américain classique.",
      "Overlaps and whipped crosses. Classic South American profile.",
    ),
  },
  {
    slug: "sekou-traore",
    firstName: "Sékou",
    lastName: "Traoré",
    age: 18,
    position: pos("Milieu offensif", "Attacking midfielder"),
    nationality: nat("Mali", "Mali"),
    photo: img("photo-1606925797300-0b35e9d1794f"),
    sport: "football",
    academyGroup: "u14-20",
    talent: true,
    club: "Génération Foot",
    videoId: "8nLGCZ9Yz_0",
    bio: bio(
      "Passeur et dribbleur. Dernière saison : 11 buts, 14 passes décisives.",
      "Creator and dribbler. Last season: 11 goals, 14 assists.",
    ),
  },
  {
    slug: "noah-bennett",
    firstName: "Noah",
    lastName: "Bennett",
    age: 17,
    position: pos("Ailier", "Winger"),
    nationality: nat("USA", "USA"),
    photo: img("photo-1560272564-c83b66b1ad12"),
    sport: "football",
    academyGroup: "u14-20",
    talent: true,
    club: "Inter Miami CF Academy",
    videoId: "1d_4iil8v0A",
    bio: bio(
      "Athlétisme MLS, pied droit tranchant. Stage prévu en Europe.",
      "MLS athleticism, sharp right foot. Internship planned in Europe.",
    ),
  },
  {
    slug: "fatou-diop",
    firstName: "Fatou",
    lastName: "Diop",
    age: 16,
    position: pos("Sprint 100 m", "100m sprint"),
    nationality: nat("Sénégal", "Senegal"),
    photo: img("photo-1461896836934-ffe607ba6851"),
    sport: "athletics",
    academyGroup: "u14-20",
    talent: true,
    club: "ASC Jeanne d’Arc",
    bio: bio(
      "11.42 s à 16 ans. Programme mixte athlétisme / préparation football.",
      "11.42s at 16. Mixed athletics / football prep programme.",
    ),
  },
  {
    slug: "malik-johnson",
    firstName: "Malik",
    lastName: "Johnson",
    age: 19,
    position: pos("Meneur", "Point guard"),
    nationality: nat("USA", "USA"),
    photo: img("photo-1546519638-68e109498ffc"),
    sport: "basketball",
    academyGroup: "u20-23",
    talent: true,
    club: "Miami Heat Youth",
    bio: bio(
      "Vision et rythme. Piste NCAA et clubs européens suivis.",
      "Vision and tempo. NCAA and European clubs being tracked.",
    ),
  },
  {
    slug: "yannick-koffi",
    firstName: "Yannick",
    lastName: "Koffi",
    age: 24,
    position: pos("Avant-centre", "Striker"),
    nationality: nat("Côte d’Ivoire", "Ivory Coast"),
    photo: img("photo-1518091043644-c1d4457512c8"),
    sport: "football",
    club: "CD Tenerife",
    contracted: {
      years: "2023-2025",
      salary: "€42k / mois",
      marketValue: "€4.8 M",
    },
    bio: bio(
      "Renard de surface. 14 buts en 28 matches lors de sa première saison européenne.",
      "Box predator. 14 goals in 28 games in his first European season.",
    ),
  },
  {
    slug: "sofia-reyes",
    firstName: "Sofía",
    lastName: "Reyes",
    age: 23,
    position: pos("Milieu relayeuse", "Central midfielder"),
    nationality: nat("Mexique", "Mexico"),
    photo: img("photo-1526232761682-d26e03ac148e"),
    sport: "football",
    club: "OL Reign",
    contracted: {
      years: "2022-2024",
      salary: "€28k / mois",
      marketValue: "€2.1 M",
    },
    bio: bio(
      "Volume de jeu et précision. Capitaine en sélection U23.",
      "High volume and accuracy. U23 national captain.",
    ),
  },
  {
    slug: "pedro-almeida",
    firstName: "Pedro",
    lastName: "Almeida",
    age: 27,
    position: pos("Arrière gauche", "Left back"),
    nationality: nat("Brésil", "Brazil"),
    photo: img("photo-1489944440615-453fc2b6a9a9"),
    sport: "football",
    club: "Genoa CFC",
    contracted: {
      years: "2021-2023",
      salary: "€55k / mois",
      marketValue: "€6.0 M",
    },
    bio: bio(
      "Projection et centres. Titulaire indiscutable depuis 18 mois.",
      "Projection and delivery. Undisputed starter for 18 months.",
    ),
  },
  {
    slug: "aminata-ba",
    firstName: "Aminata",
    lastName: "Ba",
    age: 22,
    position: pos("Ailière", "Winger"),
    nationality: nat("Sénégal", "Senegal"),
    photo: img("photo-1536922246289-88c42f957773"),
    sport: "football",
    club: "FC Fleury",
    contracted: {
      years: "2024-2026",
      salary: "€18k / mois",
      marketValue: "€1.4 M",
    },
    bio: bio(
      "Première saison en D1. Progression rapide, dossier Europe ouvert.",
      "First D1 season. Fast progression, European file open.",
    ),
  },
  {
    slug: "james-okonkwo",
    firstName: "James",
    lastName: "Okonkwo",
    age: 26,
    position: pos("Poids welter", "Welterweight"),
    nationality: nat("Nigeria / USA", "Nigeria / USA"),
    photo: img("photo-1549719386-74dfcbf7dbed"),
    sport: "boxing",
    club: "Miami Fight Club",
    contracted: {
      years: "2023-2025",
      salary: "Sur demande",
      marketValue: "Top 15 WBC",
    },
    bio: bio(
      "18–1–0. Style technique, visé IBF 2027.",
      "18–1–0. Technical style, IBF target 2027.",
    ),
  },
  {
    slug: "theo-garcia",
    firstName: "Théo",
    lastName: "Garcia",
    age: 21,
    position: pos("Gardien", "Goalkeeper"),
    nationality: nat("Espagne", "Spain"),
    photo: img("photo-1553778263-73a83bab9b0c"),
    sport: "football",
    freeAgentGroup: "gk",
    bio: bio(
      "1,92 m, jeu au pied Liga. Fin de contrat cet été.",
      "1.92m, Liga-level distribution. Contract ending this summer.",
    ),
  },
  {
    slug: "moussa-kane",
    firstName: "Moussa",
    lastName: "Kane",
    age: 25,
    position: pos("Gardien", "Goalkeeper"),
    nationality: nat("Mali", "Mali"),
    photo: img("photo-1508098682722-e99c43a406b2"),
    sport: "football",
    freeAgentGroup: "gk",
    bio: bio(
      "Expérience Ligue 1. Cherche un projet de titulaire.",
      "Ligue 1 experience. Looking for a starting project.",
    ),
  },
  {
    slug: "adrian-cole",
    firstName: "Adrian",
    lastName: "Cole",
    age: 24,
    position: pos("Arrière gauche", "Left back"),
    nationality: nat("Jamaïque", "Jamaica"),
    photo: img("photo-1575361204480-aadea25e6e68"),
    sport: "football",
    freeAgentGroup: "def",
    bio: bio(
      "Vitesse et duels. Passeport UK. Ouvert Europe / MLS.",
      "Pace and duels. UK passport. Open to Europe / MLS.",
    ),
  },
  {
    slug: "raphael-owusu",
    firstName: "Raphaël",
    lastName: "Owusu",
    age: 28,
    position: pos("Arrière droit", "Right back"),
    nationality: nat("Ghana", "Ghana"),
    photo: img("photo-1517466787929-bc90951d0974"),
    sport: "football",
    freeAgentGroup: "def",
    bio: bio(
      "Plus de 200 matches pro. Leadership vestiaire.",
      "200+ pro appearances. Dressing-room leader.",
    ),
  },
  {
    slug: "enzo-morel",
    firstName: "Enzo",
    lastName: "Morel",
    age: 22,
    position: pos("Milieu relayeur", "Box-to-box"),
    nationality: nat("France", "France"),
    photo: img("photo-1560272564-c83b66b1ad12"),
    sport: "football",
    freeAgentGroup: "mid",
    bio: bio(
      "Volume, pressing. Formé à Lyon. Libre de tout contrat.",
      "Volume, pressing. Lyon academy. Free of contract.",
    ),
  },
  {
    slug: "kwame-asante",
    firstName: "Kwame",
    lastName: "Asante",
    age: 23,
    position: pos("Milieu défensif", "Defensive midfielder"),
    nationality: nat("Ghana", "Ghana"),
    photo: img("photo-1606925797300-0b35e9d1794f"),
    sport: "football",
    freeAgentGroup: "mid",
    bio: bio(
      "Récupérateur propre. Intéressé par l’Asie et l’Europe de l’Est.",
      "Clean ball-winner. Interested in Asia and Eastern Europe.",
    ),
  },
  {
    slug: "lina-ferreira",
    firstName: "Lina",
    lastName: "Ferreira",
    age: 21,
    position: pos("Meneuse de jeu", "No. 10"),
    nationality: nat("Portugal", "Portugal"),
    photo: img("photo-1594381898411-846e7d193883"),
    sport: "football",
    freeAgentGroup: "cam",
    bio: bio(
      "Dernière passe, frappe lointaine. Dossier Liga F ouvert.",
      "Final ball, long-range shot. Liga F file open.",
    ),
  },
  {
    slug: "abdoulaye-sow",
    firstName: "Abdoulaye",
    lastName: "Sow",
    age: 20,
    position: pos("Milieu offensif", "Attacking midfielder"),
    nationality: nat("Sénégal", "Senegal"),
    photo: img("photo-1574629810360-7efbbe195018"),
    sport: "football",
    freeAgentGroup: "cam",
    bio: bio(
      "Produit de l’académie Antonio. Prêt pour un premier contrat pro Europe.",
      "Antonio academy graduate. Ready for a first European pro contract.",
    ),
  },
  {
    slug: "marco-silva",
    firstName: "Marco",
    lastName: "Silva",
    age: 26,
    position: pos("Avant-centre", "Striker"),
    nationality: nat("Brésil", "Brazil"),
    photo: img("photo-1518091043644-c1d4457512c8"),
    sport: "football",
    freeAgentGroup: "st",
    bio: bio(
      "9 buts en 16 matches au Japon. Cherche un défi européen.",
      "9 goals in 16 games in Japan. Seeking a European challenge.",
    ),
  },
  {
    slug: "chloe-martin",
    firstName: "Chloé",
    lastName: "Martin",
    age: 24,
    position: pos("Attaquante", "Forward"),
    nationality: nat("Canada", "Canada"),
    photo: img("photo-1517838277536-f5f99be501cd"),
    sport: "football",
    freeAgentGroup: "st",
    bio: bio(
      "NWSL puis prêt en Suède. Disponible immédiatement.",
      "NWSL then loan in Sweden. Available immediately.",
    ),
  },
];

export const partners: Partner[] = [
  {
    slug: "racing-club-strasbourg",
    name: "Partenaire Europe · Formation",
    region: "europe",
    city: "Strasbourg",
    photo: img("photo-1522778119026-d647f0596c20"),
    document: "/documents/partenariat-europe.pdf",
  },
  {
    slug: "club-benfica-network",
    name: "Réseau ibérique",
    region: "europe",
    city: "Lisbonne",
    photo: img("photo-1489944440615-453fc2b6a9a9"),
    document: "/documents/partenariat-europe.pdf",
  },
  {
    slug: "tokyo-united",
    name: "Tokyo United Academy",
    region: "asia",
    city: "Tokyo",
    photo: img("photo-1540959733332-eab4deabeeaf"),
    document: "/documents/partenariat-asie.pdf",
  },
  {
    slug: "seoul-scouts",
    name: "Seoul Scouting Desk",
    region: "asia",
    city: "Séoul",
    photo: img("photo-1517154421773-052f85b2ab69"),
    document: "/documents/partenariat-asie.pdf",
  },
  {
    slug: "inter-miami-path",
    name: "Americas Pathway",
    region: "america",
    city: "Miami",
    photo: img("photo-1508098682722-e99c43a406b2"),
    document: "/documents/partenariat-amerique.pdf",
  },
  {
    slug: "sao-paulo-link",
    name: "São Paulo Link",
    region: "america",
    city: "São Paulo",
    photo: img("photo-1483729558449-99ef03ec8c1d"),
    document: "/documents/partenariat-amerique.pdf",
  },
  {
    slug: "dakar-sacre-coeur",
    name: "Dakar Formation Hub",
    region: "africa",
    city: "Dakar",
    photo: img("photo-1574629810360-7efbbe195018"),
    document: "/documents/partenariat-afrique.pdf",
  },
  {
    slug: "abidjan-elite",
    name: "Abidjan Elite",
    region: "africa",
    city: "Abidjan",
    photo: img("photo-1606925797300-0b35e9d1794f"),
    document: "/documents/partenariat-afrique.pdf",
  },
];

export const gallery: GalleryItem[] = [
  {
    id: "train-1",
    kind: "photo",
    topic: "training",
    title: bio("Travail technique · Dakar", "Technical session · Dakar"),
    image: img("photo-1574629810360-7efbbe195018"),
  },
  {
    id: "train-2",
    kind: "photo",
    topic: "training",
    title: bio("Préparation physique", "Athletic preparation"),
    image: img("photo-1517838277536-f5f99be501cd"),
  },
  {
    id: "train-3",
    kind: "photo",
    topic: "training",
    title: bio("Gardiens · séance spécifique", "Goalkeepers · specialist session"),
    image: img("photo-1579952363873-27f3bade9f55"),
  },
  {
    id: "match-1",
    kind: "photo",
    topic: "match",
    title: bio("U20 · match amical", "U20 · friendly"),
    image: img("photo-1431324155629-1a6deb1dec8d"),
  },
  {
    id: "match-2",
    kind: "photo",
    topic: "match",
    title: bio("Nuit de gala · Miami", "Gala night · Miami"),
    image: img("photo-1508098682722-e99c43a406b2"),
  },
  {
    id: "match-3",
    kind: "photo",
    topic: "match",
    title: bio("Finale académie", "Academy final"),
    image: img("photo-1518091043644-c1d4457512c8"),
  },
  {
    id: "vid-train",
    kind: "video",
    topic: "training",
    title: bio("Séance collective", "Collective session"),
    image: img("photo-1517466787929-bc90951d0974"),
    videoId: "1d_4iil8v0A",
  },
  {
    id: "vid-match",
    kind: "video",
    topic: "match",
    title: bio("Résumé de match", "Match highlights"),
    image: img("photo-1575361204480-aadea25e6e68"),
    videoId: "K6Dyhp5bL-s",
  },
];

export const camps: Camp[] = [
  {
    id: "dakar-2025",
    title: bio("Dakar Summer Camp 2025", "Dakar Summer Camp 2025"),
    place: bio("Complexe Antonio, Dakar", "Antonio Complex, Dakar"),
    dates: bio("12 — 26 juillet 2025", "12 — 26 July 2025"),
    image: img("photo-1574629810360-7efbbe195018"),
    videoId: "1d_4iil8v0A",
    summary: bio(
      "180 jeunes, 12 clubs scouts, 6 signatures de stage en Europe.",
      "180 youth players, 12 scouting clubs, 6 internship signatures in Europe.",
    ),
  },
  {
    id: "miami-2026",
    upcoming: true,
    title: bio("Miami Summer Camp 2026", "Miami Summer Camp 2026"),
    place: bio("Miami Beach Training Centre", "Miami Beach Training Centre"),
    dates: bio("6 — 20 juillet 2026", "6 — 20 July 2026"),
    image: img("photo-1508098682722-e99c43a406b2"),
    summary: bio(
      "Programme mixte football & athlétisme. Places limitées. Pré-inscription ouverte.",
      "Mixed football & athletics programme. Limited places. Pre-registration open.",
    ),
  },
];

export function playerName(player: Player) {
  return `${player.firstName} ${player.lastName}`;
}

export function academyPlayers(group: AcademyGroup) {
  return players.filter((p) => p.academyGroup === group);
}

export function talentPlayers() {
  return players.filter((p) => p.talent);
}

export function contractedPlayers() {
  return players.filter((p) => p.contracted);
}

export function freeAgents(group?: FreeAgentGroup) {
  const list = players.filter((p) => p.freeAgentGroup);
  return group ? list.filter((p) => p.freeAgentGroup === group) : list;
}

export function getPlayer(slug: string) {
  return players.find((p) => p.slug === slug);
}

export function partnersByRegion(region: Region) {
  return partners.filter((p) => p.region === region);
}

export function localize(msg: Msg, locale: Locale) {
  return t(msg, locale);
}
