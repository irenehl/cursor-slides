import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { concepts } from "../data/deck-content";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideConcepts() {
  return (
    <SlideFrame kicker="Conceptos" variant="grid-alt">
      <div className="flex flex-col">
        <motion.h2
          className="max-w-[24ch] font-display text-[72px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Cómo <span className="text-accent">funciona</span> todo esto
        </motion.h2>

        <div className="mt-12 grid grid-cols-2 gap-6">
          {concepts.map((concept, i) => (
            <motion.div
              key={concept.key}
              className="group flex items-start gap-6 border border-border bg-surface px-8 py-8 transition-[border-color] duration-300 hover:border-accent/35"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease }}
            >
              <span className="font-mono text-[1.6rem] font-medium leading-none text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[1.9rem] font-semibold leading-tight text-fg">
                  {concept.title}
                </h3>
                <p className="mt-3 font-display text-[1.15rem] leading-[1.5] text-fg-2">
                  {concept.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
