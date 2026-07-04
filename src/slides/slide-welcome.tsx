import { motion } from "motion/react";

import { SlideBackground } from "./slide-background";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideWelcome() {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden">
      <SlideBackground variant="poster" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-[120px] text-center">
        <motion.span
          className="tag mb-10"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          Cursor · El Salvador
        </motion.span>

        <motion.img
          src="/sponsors/cursor-dark.svg"
          alt="Cursor"
          className="mb-12 h-[132px] w-auto"
          initial={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        />

        <motion.h1
          className="font-display text-[128px] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-white"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease }}
        >
          Bienvenidos
        </motion.h1>

        <motion.p
          className="mt-8 max-w-[720px] font-mono text-[1.15rem] tracking-[0.06em] text-white/60"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease }}
        >
          La historia de cómo una comunidad de builders cambió el mapa de la IA en la región.
        </motion.p>

        <motion.div
          className="mt-14 flex items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
        >
          <span className="h-px w-20 bg-white/25" />
          <span className="font-mono text-[0.8rem] tracking-[0.3em] text-white/50">
            <span className="uppercase">Cursor SV &rarr;</span> AiLabs
          </span>
          <span className="h-px w-20 bg-white/25" />
        </motion.div>
      </div>
    </div>
  );
}
