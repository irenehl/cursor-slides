import type { SlideDefinition } from "../deck/types";
import { SlideBackdrop } from "./slide-backdrop";
import { SlideWelcome } from "./slide-welcome";
import { SlideOrigin } from "./slide-origin";
import { SlideRebrand } from "./slide-rebrand";
import { SlideFirstEvent } from "./slide-first-event";
import { SlideStats } from "./slide-stats";
import { SlideSponsorsExternal } from "./slide-sponsors-external";
import { SlideSponsorsLocal } from "./slide-sponsors-local";
import { SlideMentors } from "./slide-mentors";
import { SlideConcepts } from "./slide-concepts";
import { SlidePrizes } from "./slide-prizes";
import { SlideTracks } from "./slide-tracks";
import { SlidePodium } from "./slide-podium";
import { SlideLogistics } from "./slide-logistics";
import { SlideSubmit } from "./slide-submit";
import { SlideRubric } from "./slide-rubric";

/**
 * Ordered deck. Each entry points to a fully bespoke slide component — there is
 * intentionally no slide engine; this array is the only shared coordination.
 */
export const slides: SlideDefinition[] = [
  { id: "backdrop", title: "Sponsors", Component: SlideBackdrop },
  { id: "welcome", title: "Bienvenidos", Component: SlideWelcome },
  { id: "origin", title: "Origen · Cursor SV", Component: SlideOrigin },
  { id: "rebrand", title: "Cursor SV → AiLabs", Component: SlideRebrand },
  { id: "first-event", title: "Primer evento", Component: SlideFirstEvent },
  { id: "stats", title: "En números", Component: SlideStats },
  { id: "sponsors-external", title: "Sponsors internacionales", Component: SlideSponsorsExternal },
  { id: "sponsors-local", title: "Sponsors locales", Component: SlideSponsorsLocal },
  { id: "mentors", title: "Mentores", Component: SlideMentors },
  { id: "concepts", title: "Conceptos", Component: SlideConcepts },
  { id: "prizes", title: "Premios y créditos", Component: SlidePrizes },
  { id: "tracks", title: "Tracks de sponsors", Component: SlideTracks },
  { id: "podium", title: "Ganadores generales", Component: SlidePodium },
  { id: "logistics", title: "Logística", Component: SlideLogistics },
  { id: "submit", title: "Cómo enviar", Component: SlideSubmit },
  { id: "rubric", title: "Cómo se evalúa", Component: SlideRubric },
];
