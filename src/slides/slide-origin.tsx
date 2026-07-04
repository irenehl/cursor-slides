import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideOrigin() {
  return (
    <SlideFrame kicker="Origen">
      <div className="grid grid-cols-12 items-center gap-16">
        <motion.div
          className="col-span-7"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
        >
          <p className="font-mono text-[1rem] tracking-[0.16em] uppercase text-fg-4">
            Todo empezó como
          </p>
          <h2 className="mt-4 font-display text-[104px] font-bold uppercase leading-[0.92] tracking-[-0.02em] text-fg">
            Cursor <span className="text-accent">SV</span>
          </h2>
          <p className="mt-8 max-w-[52ch] font-display text-[1.6rem] leading-[1.55] text-fg-2">
            Un grupo pequeño de desarrolladores curiosos que se juntaban a compartir
            lo que aprendían usando IA para construir más rápido.
          </p>
        </motion.div>

        <motion.div
          className="col-span-5 flex flex-col gap-5"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease }}
        >
          {[
            { k: "Formato", v: "Meetups y sesiones de builders" },
            { k: "Motivación", v: "Aprender haciendo, en comunidad" },
            { k: "Espíritu", v: "Abierto, local, sin barreras" },
          ].map((row) => (
            <div key={row.k} className="border border-border bg-surface px-7 py-6">
              <p className="font-mono text-[0.72rem] tracking-[0.2em] uppercase text-fg-4">
                {row.k}
              </p>
              <p className="mt-2 font-display text-[1.4rem] leading-snug text-fg">{row.v}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </SlideFrame>
  );
}
