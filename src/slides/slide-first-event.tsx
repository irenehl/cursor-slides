import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideFirstEvent() {
  return (
    <SlideFrame kicker="Un hito">
      <div className="flex flex-col">
        <motion.p
          className="font-mono text-[1.05rem] tracking-[0.16em] uppercase text-fg-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          Lo que nunca antes había pasado
        </motion.p>

        <motion.h2
          className="mt-6 max-w-[20ch] font-display text-[110px] font-bold uppercase leading-[0.92] tracking-[-0.025em] text-fg"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
        >
          El 1<span className="text-accent">er</span> evento de este{" "}
          <span className="text-accent">tamaño</span> en la región
        </motion.h2>

        <motion.div
          className="mt-14 flex items-stretch gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease }}
        >
          <span className="w-1.5 bg-accent" />
          <p className="max-w-[68ch] font-display text-[1.55rem] leading-[1.55] text-fg-2">
            Ningún encuentro de builders con IA en Centroamérica había reunido a esta
            cantidad de personas, sponsors y mentores en un mismo lugar. Marcamos un
            precedente para toda la comunidad.
          </p>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
