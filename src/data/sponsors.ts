/**
 * Sponsor logo entries split into "external" (international product partners)
 * and "local" (El Salvador companies). Adjust the split freely — logo assets
 * live in `/public/sponsors`. `lightSrc` renders on the light theme (dark ink),
 * `darkSrc` renders on the dark theme (light ink).
 */
export interface SponsorLogo {
  id: string;
  label: string;
  url: string;
  lightSrc: string;
  darkSrc?: string;
  /** White-on-transparent marks that must be darkened in light UI. */
  invertInLightMode?: boolean;
  /** Optional per-logo height override (px on the 1600x900 canvas). */
  height?: number;
}

const S = "/sponsors";

/** International / product sponsors ("de afuera"). */
export const externalSponsors: SponsorLogo[] = [
  { id: "cursor", label: "Cursor", url: "https://cursor.com", lightSrc: `${S}/cursor-light.svg`, darkSrc: `${S}/cursor-dark.svg` },
  { id: "codex", label: "Codex", url: "https://openai.com/codex", lightSrc: `${S}/codex-logo.svg`, darkSrc: `${S}/codex.svg` },
  { id: "n8n", label: "n8n", url: "https://n8n.io", lightSrc: `${S}/n8n-logo.svg`, darkSrc: `${S}/n8n-logo-dark.svg` },
  { id: "elevenlabs", label: "ElevenLabs", url: "https://elevenlabs.io", lightSrc: `${S}/elevenlabs-light.svg`, darkSrc: `${S}/elevenlabs-dark.svg` },
  { id: "fal", label: "Fal", url: "https://fal.ai", lightSrc: `${S}/fal-light.svg`, darkSrc: `${S}/fal-dark.svg` },
  { id: "exa", label: "Exa", url: "https://exa.ai", lightSrc: `${S}/exa-light.svg`, darkSrc: `${S}/exa-dark.svg` },
  { id: "firecrawl", label: "Firecrawl", url: "https://firecrawl.dev", lightSrc: `${S}/firecrawl-light.svg`, darkSrc: `${S}/firecrawl-dark.svg` },
  { id: "netlify", label: "Netlify", url: "https://netlify.com", lightSrc: `${S}/netlify-light.svg`, darkSrc: `${S}/netlify-dark.svg` },
  { id: "mistral", label: "Mistral", url: "https://mistral.ai", lightSrc: `${S}/mistral-light.svg`, darkSrc: `${S}/mistral.svg` },
  { id: "supabase", label: "Supabase", url: "https://supabase.com", lightSrc: `${S}/supabase-light.svg`, darkSrc: `${S}/supabase.svg` },
  { id: "wispr", label: "Wispr Flow", url: "https://wisprflow.ai", lightSrc: `${S}/wispr-light.svg`, darkSrc: `${S}/wispr-dark.svg` },
  { id: "cognition", label: "Cognition", url: "https://cognition.ai", lightSrc: `${S}/cognition-light.svg`, darkSrc: `${S}/cognition-dark.svg` },
  { id: "datamcp", label: "DataMCP", url: "https://datamcp.ai", lightSrc: `${S}/datamcp.svg`, darkSrc: `${S}/datamcp.svg`, invertInLightMode: true },
  { id: "ieee", label: "IEEE", url: "https://computer.org", lightSrc: `${S}/ieee.svg`, darkSrc: `${S}/ieee-white.svg` },
];

/** Local El Salvador sponsors ("locales"). */
export const localSponsors: SponsorLogo[] = [
  { id: "abaco", label: "Abaco", url: "https://abacocapital.co", lightSrc: `${S}/abaco-light.svg`, darkSrc: `${S}/abaco-dark.svg` },
  { id: "boxful", label: "Boxful", url: "https://goboxful.com", lightSrc: `${S}/boxful-light.svg`, darkSrc: `${S}/boxful-dark.svg` },
  { id: "drop", label: "Drop", url: "https://soydrop.com", lightSrc: `${S}/drop-light.svg`, darkSrc: `${S}/drop-dark.svg` },
  { id: "kreali", label: "Kreali", url: "https://krealistudio.com", lightSrc: `${S}/kreali-light.svg`, darkSrc: `${S}/kreali-dark.svg` },
  { id: "gamesquad", label: "GameSquad", url: "https://gamesquad.online", lightSrc: `${S}/gamesquad-light.svg`, darkSrc: `${S}/gamesquad-dark.svg` },
  { id: "dma", label: "DMA Analytics", url: "https://dmaanalytics.com", lightSrc: `${S}/dma-light.svg`, darkSrc: `${S}/dma-dark.svg` },
  { id: "crafter", label: "Crafter", url: "https://crafter.studio", lightSrc: `${S}/crafter-light.svg`, darkSrc: `${S}/crafter-dark.svg` },
  { id: "esrobotica", label: "EsRobotica", url: "https://esrobotica.com", lightSrc: `${S}/esrobotica-light.svg`, darkSrc: `${S}/esrobotica-dark.svg` },
  { id: "maca", label: "Maca", url: "https://maca.sv", lightSrc: `${S}/maca-light.svg`, darkSrc: `${S}/maca-dark.svg` },
  { id: "yonjob", label: "Yonjob", url: "https://yonjobsv.com", lightSrc: `${S}/yonjob-light.svg`, darkSrc: `${S}/yonjob-dark.svg` },
  { id: "nubiwork", label: "Nub;Work", url: "https://nubi.work", lightSrc: `${S}/nubiwork-light.png`, darkSrc: `${S}/nubiwork-dark.svg` },
  { id: "simov", label: "Simov", url: "https://simov.io", lightSrc: `${S}/simov-light.svg`, darkSrc: `${S}/simov-dark.svg` },
  { id: "weris", label: "Weris", url: "https://weris.app", lightSrc: `${S}/weris_light.svg`, darkSrc: `${S}/weris_dark.svg` },
  { id: "searchyou", label: "SearchYou", url: "https://searchyou.lat", lightSrc: `${S}/searchyou-light.svg`, darkSrc: `${S}/searchyou-dark.svg` },
  { id: "rcns", label: "RCNS", url: "https://rcns.sv", lightSrc: `${S}/rcns-light.svg`, darkSrc: `${S}/rcns-dark.svg` },
  { id: "svnet", label: "SVNet", url: "https://svnet.sv", lightSrc: `${S}/svnet-light.svg`, darkSrc: `${S}/svnet-dark.svg` },
  { id: "gad-dev", label: "GAD Dev", url: "https://gad.dev", lightSrc: `${S}/gad-dev-light.svg`, darkSrc: `${S}/gad-dev.svg` },
  { id: "from021", label: "Zero Two One", url: "https://from021.io", lightSrc: `${S}/from021.svg`, darkSrc: `${S}/from021.svg`, invertInLightMode: true },
  { id: "zavu", label: "Zavu", url: "https://zavu.dev", lightSrc: `${S}/zavu-light.svg`, darkSrc: `${S}/zavu-dark.svg` },
  { id: "ufg", label: "UFG", url: "https://ufg.edu.sv", lightSrc: `${S}/ufg-light.svg`, darkSrc: `${S}/ufg-dark.svg` },
];
