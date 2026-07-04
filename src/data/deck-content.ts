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
  { value: "$557", label: "En créditos para cada builder", sublabel: "Desde el día uno" },
  { value: "$110K", label: "Recolectados en créditos y premios", sublabel: "Tracks de sponsors y podio" },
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
  { id: "codex", name: "Codex", perk: "$100 créditos Codex + $50 API OpenAI", value: "$100 + $50", lightSrc: `${S}/codex-logo.svg`, darkSrc: `${S}/codex.svg` },
  { id: "zavu", name: "Zavu", perk: "3 meses de Hobby", value: "$75", lightSrc: `${S}/zavu-light.svg`, darkSrc: `${S}/zavu-dark.svg` },
  { id: "elevenlabs", name: "ElevenLabs", perk: "1 mes de Creator", value: "$22", lightSrc: `${S}/elevenlabs-light.svg`, darkSrc: `${S}/elevenlabs-dark.svg` },
  { id: "cognition", name: "Devin", perk: "Créditos API", value: "$40", lightSrc: `${S}/cognition-light.svg`, darkSrc: `${S}/cognition-dark.svg` },
  { id: "exa", name: "Exa", perk: "$50 en créditos de búsqueda", value: "$50", lightSrc: `${S}/exa-light.svg`, darkSrc: `${S}/exa-dark.svg` },
  { id: "wispr", name: "Wispr Flow", perk: "Trial Wispr Flow Pro", value: "$50", lightSrc: `${S}/wispr-light.svg`, darkSrc: `${S}/wispr-dark.svg` },
  { id: "n8n", name: "n8n", perk: "1 mes de Pro", value: "$60", lightSrc: `${S}/n8n-logo.svg`, darkSrc: `${S}/n8n-logo-dark.svg` },
  { id: "cursor", name: "Cursor", perk: "1 mes de Pro+", value: "$50", lightSrc: `${S}/cursor-light.svg`, darkSrc: `${S}/cursor-dark.svg` },
  { id: "firecrawl", name: "Firecrawl", perk: "10K créditos", value: "$20", lightSrc: `${S}/firecrawl-light.svg`, darkSrc: `${S}/firecrawl-dark.svg` },
  { id: "langsmith", name: "LangSmith", perk: "2 meses de Pro", value: "$40" },
  { id: "fal", name: "Fal", perk: "$100 créditos por equipo", value: "$100", lightSrc: `${S}/fal-light.svg`, darkSrc: `${S}/fal-dark.svg` },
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
  total: string;
  items: { label: string; amount: string; detail?: string }[];
}

export const podiumProjection = "proyección @ 4 miembros";

export const podium: PodiumPlace[] = [
  {
    place: "1er lugar",
    total: "~$2.7K",
    items: [
      { label: "Efectivo para el equipo", amount: "$500" },
      { label: "Créditos Cursor [total equipo]", amount: "$1,000", detail: "($250 × 4)" },
      { label: "3 meses ElevenLabs Pro [total equipo]", amount: "~$1,200", detail: "($297 × 4)" },
    ],
  },
  {
    place: "2do lugar",
    total: "$900",
    items: [
      { label: "Efectivo para el equipo", amount: "$300" },
      { label: "Créditos Cursor [total equipo]", amount: "$600", detail: "($150 × 4)" },
    ],
  },
  {
    place: "3er lugar",
    total: "$600",
    items: [
      { label: "Efectivo para el equipo", amount: "$200" },
      { label: "Créditos Cursor [total equipo]", amount: "$400", detail: "($100 × 4)" },
    ],
  },
];

export const podiumFooter =
  "Equipos de 2–5 · totales proyectados con 4 (ej.) · totales del podio redondeados · Los créditos por miembro se multiplican por el tamaño del equipo; el efectivo es por equipo.";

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

export const submissionHub = [
  "Entrá al hub con el mismo email de Luma",
  "Un integrante crea el equipo en el formulario",
  "Poné tu nombre — recibís un código de equipo",
  "Compartí el código; el resto se une después",
  "Con ese código llenan los checkpoints del evento",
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
    weight: 20,
    tagline: "Documentá el proceso como un journal, no solo lo técnico.",
    points: [
      { label: "Journal del proceso: fotos, avances, detrás de cámaras", pts: 8 },
      { label: "Presencia en redes: posts, tweets, hilos", pts: 7 },
      { label: "Tracking de progreso del proyecto", pts: 5 },
    ],
  },
  {
    id: "be-the-best",
    title: "Be the best",
    weight: 30,
    tagline: "Háganlo al 100% — la mejor versión de todo.",
    points: [
      { label: "Ambición y originalidad de la idea", pts: 15 },
      { label: "Acabado y pulido del resultado", pts: 15 },
    ],
  },
];

export const rubricBonuses = [
  { label: "Post más viral", pts: "+15" },
  { label: "Mejor foto del evento", pts: "+10" },
  { label: "Mejor hilo del proyecto", pts: "+5" },
];
