import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { LogoGrid } from "./logo-grid";
import { localSponsors } from "../data/sponsors";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideSponsorsLocal() {
  return (
    <SlideFrame kicker="Ecosistema local" variant="grid-alt">
      <div className="flex flex-col">
        <motion.div
          className="mb-10 flex items-end justify-between"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <h2 className="font-display text-[68px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg">
            Sponsors <span className="text-accent">locales</span>
          </h2>
          <p className="max-w-[34ch] text-right font-display text-[1.2rem] leading-[1.5] text-fg-3">
            El talento y las empresas salvadoreñas que creen en construir desde casa.
          </p>
        </motion.div>

        <LogoGrid logos={localSponsors} columns={5} cellHeight={96} />
      </div>
    </SlideFrame>
  );
}
