import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { LogoGrid } from "./logo-grid";
import { externalSponsors } from "../data/sponsors";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideSponsorsExternal() {
  return (
    <SlideFrame kicker="Aliados globales">
      <div className="flex flex-col">
        <motion.div
          className="mb-10 flex items-end justify-between"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <h2 className="font-display text-[68px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg">
            Sponsors <span className="text-accent">internacionales</span>
          </h2>
          <p className="max-w-[34ch] text-right font-display text-[1.2rem] leading-[1.5] text-fg-3">
            Las herramientas de IA que impulsan a builders en todo el mundo, aquí con nosotros.
          </p>
        </motion.div>

        <LogoGrid logos={externalSponsors} columns={5} cellHeight={104} />
      </div>
    </SlideFrame>
  );
}
