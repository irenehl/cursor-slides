import { externalSponsors, localSponsors } from "./sponsors";
import { STAFF_PHOTO_SLUGS, type StaffPhotoSlug } from "./staff-photos";

/**
 * Stat figures shown on the "stats" slide.
 * NOTE: values marked PLACEHOLDER — replace with the real numbers.
 */
export interface DeckStat {
  /** Numeric target for the count-up animation. */
  value: number;
  /** Prefix rendered before the number (e.g. "$"). */
  prefix?: string;
  /** Suffix rendered after the number (e.g. "K", "+"). */
  suffix?: string;
  label: string;
  sublabel: string;
}

export const totalSponsors = externalSponsors.length + localSponsors.length;

export const deckStats: DeckStat[] = [
  {
    value: totalSponsors,
    suffix: "+",
    label: "Sponsors",
    sublabel: "Aliados locales e internacionales",
  },
  {
    // PLACEHOLDER — reemplazar con el monto real recaudado en créditos.
    value: 250,
    prefix: "$",
    suffix: "K+",
    label: "En créditos",
    sublabel: "Recaudados para la comunidad",
  },
  {
    // PLACEHOLDER — reemplazar con el número real de participantes.
    value: 200,
    suffix: "+",
    label: "Builders",
    sublabel: "Reunidos en un solo evento",
  },
];

/**
 * Core concepts explained on the closing slide.
 * PLACEHOLDER copy — ajustar a la narrativa final del evento.
 */
export interface ConceptItem {
  key: string;
  title: string;
  description: string;
}

export const concepts: ConceptItem[] = [
  {
    key: "buildathon",
    title: "Buildathon",
    description:
      "Una maratón intensiva donde los equipos construyen productos reales de principio a fin, usando IA como copiloto.",
  },
  {
    key: "mentoria",
    title: "Mentoría",
    description:
      "Expertos de la industria acompañan a cada equipo: desde la idea hasta el pitch final, sin dejar a nadie atrás.",
  },
  {
    key: "creditos",
    title: "Créditos de sponsors",
    description:
      "Acceso a las mejores herramientas de IA sin fricción — los sponsors aportan créditos para que builders experimenten libremente.",
  },
  {
    key: "comunidad",
    title: "Comunidad",
    description:
      "El evento es la excusa; la comunidad es el resultado. Conexiones que siguen construyendo mucho después del cierre.",
  },
];

/** Mentors shown on the mentors wall (preview roster uses staff headshots). */
export const mentorSlugs: StaffPhotoSlug[] = STAFF_PHOTO_SLUGS;

const S = "/sponsors";

export const prizeHeadlines = [
  { value: "$365", label: "En créditos para cada builder", sublabel: "Desde el día uno" },
  { value: "$33K+", label: "Valor total en premios", sublabel: "Tracks de sponsors y podio" },
] as const;

export interface ParticipantCredit {
  id: string;
  name: string;
  perk: string;
  value: string;
  lightSrc?: string;
  darkSrc?: string;
}

export const participantCredits: ParticipantCredit[] = [
  { id: "cursor", name: "Cursor", perk: "1 mes de Pro+", value: "$60", lightSrc: `${S}/cursor-light.svg`, darkSrc: `${S}/cursor-dark.svg` },
  { id: "codex", name: "Codex", perk: "1 mes GPT Plus + $50 API", value: "$70", lightSrc: `${S}/codex-logo.svg`, darkSrc: `${S}/codex.svg` },
  { id: "elevenlabs", name: "ElevenLabs", perk: "1 mes de Creator", value: "$22", lightSrc: `${S}/elevenlabs-light.svg`, darkSrc: `${S}/elevenlabs-dark.svg` },
  { id: "n8n", name: "n8n", perk: "1 mes de Pro", value: "$60", lightSrc: `${S}/n8n-logo.svg`, darkSrc: `${S}/n8n-logo-dark.svg` },
  { id: "zavu", name: "Zavu", perk: "3 meses de Hobby", value: "$75", lightSrc: `${S}/zavu-light.svg`, darkSrc: `${S}/zavu-dark.svg` },
  { id: "supabase", name: "Supabase", perk: "2 meses de Pro", value: "$38", lightSrc: `${S}/supabase-light.svg`, darkSrc: `${S}/supabase.svg` },
  { id: "firecrawl", name: "Firecrawl", perk: "10K créditos", value: "~$20", lightSrc: `${S}/firecrawl-light.svg`, darkSrc: `${S}/firecrawl-dark.svg` },
  { id: "devin", name: "Devin", perk: "Créditos API", value: "$20" },
];

export interface SponsorTrack {
  id: string;
  amount: string;
  title: string;
  perk: string;
  lightSrc?: string;
  darkSrc?: string;
}

export const sponsorTracks: SponsorTrack[] = [
  { id: "codex", amount: "$10K", title: "Mejor uso de Codex · Top 3 equipos", perk: "1 año de GPT Pro por miembro", lightSrc: `${S}/codex-logo.svg`, darkSrc: `${S}/codex.svg` },
  { id: "elevenlabs", amount: "$990", title: "Mejor proyecto con ElevenLabs", perk: "3 meses de Scale por miembro", lightSrc: `${S}/elevenlabs-light.svg`, darkSrc: `${S}/elevenlabs-dark.svg` },
  { id: "n8n", amount: "$720", title: "Mejor uso de n8n", perk: "1 año de Pro por miembro", lightSrc: `${S}/n8n-logo.svg`, darkSrc: `${S}/n8n-logo-dark.svg` },
];

export interface PodiumPlace {
  place: string;
  cash: string;
  perks: string[];
}

export const podium: PodiumPlace[] = [
  { place: "1er lugar", cash: "$500", perks: ["Créditos Cursor $250 / miembro", "3 meses ElevenLabs Pro $297 / miembro"] },
  { place: "2do lugar", cash: "$300", perks: ["Créditos Cursor $150 / miembro"] },
  { place: "3er lugar", cash: "$200", perks: ["Créditos Cursor $100 / miembro"] },
];

export interface AgendaEntry {
  when: string;
  title: string;
  detail: string;
}

export const agenda: AgendaEntry[] = [
  { when: "4 Jul · 8:00", title: "Apertura", detail: "Arranque oficial en la UFG (San Salvador) y los equipos empiezan a construir." },
  { when: "~24 h", title: "Ventana de construcción", detail: "Tiempo continuo para construir con tu equipo, conectar con mentores y armar el demo." },
  { when: "5 Jul · 9:00", title: "Cierre", detail: "Demos, palabras de cierre, revisión del jurado y recap de los proyectos." },
];

export const submissionDeadline = {
  when: "5 Jul · 6:00 AM",
  place: "San Salvador",
  note: "Los líderes de equipo deben enviar antes de esta hora.",
};

export const venue = {
  name: "Universidad Francisco Gavidia (UFG)",
  city: "San Salvador",
};

export const submissionEligibility = [
  "Equipos de 4–5 personas",
  "Cada miembro se registra en Luma",
  "Asistencia presencial obligatoria",
  "Abierto a toda Centroamérica",
  "Todos los niveles de experiencia",
];

export const submissionRules = [
  "Se construye desde cero el día del evento",
  "Llega con ideas y referencias, no con código",
  "Cursor como herramienta principal recomendada",
  "Un proyecto por equipo",
];

export const submissionPrepare = [
  "Nombre del equipo y miembros (X / LinkedIn)",
  "URL del repositorio público",
  "Descripción breve (máx. 500 caracteres)",
  "Video demo — Loom o similar (hasta 100 MB)",
  "Enlace a tu publicación del evento",
];

export interface RubricCriterion {
  id: string;
  title: string;
  weight: number;
  tagline: string;
  points: { label: string; pts: number }[];
}

export const rubricCriteria: RubricCriterion[] = [
  {
    id: "tecnico",
    title: "Aspecto técnico",
    weight: 50,
    tagline: "El proyecto debe estar completo y estable al cierre.",
    points: [
      { label: "Completitud y estabilidad al finalizar el período", pts: 20 },
      { label: "Calidad técnica y ejecución (Cursor como herramienta principal)", pts: 20 },
      { label: "Demo funcional real", pts: 10 },
    ],
  },
  {
    id: "build-in-public",
    title: "Build in public",
    weight: 30,
    tagline: "Documentá el proceso como un journal, no solo lo técnico.",
    points: [
      { label: "Journal del proceso: fotos, avances, detrás de cámaras", pts: 12 },
      { label: "Presencia en redes: posts, tweets, hilos", pts: 10 },
      { label: "Tracking de progreso del proyecto", pts: 8 },
    ],
  },
  {
    id: "be-the-best",
    title: "Be the best",
    weight: 20,
    tagline: "Háganlo al 100% — la mejor versión de todo.",
    points: [
      { label: "Ambición y originalidad de la idea", pts: 10 },
      { label: "Acabado y pulido del resultado", pts: 10 },
    ],
  },
];

export const rubricBonuses = [
  { label: "Post más viral", pts: "+3" },
  { label: "Mejor foto del evento", pts: "+2" },
  { label: "Mejor hilo del proyecto", pts: "+3" },
];
