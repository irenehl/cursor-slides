import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import {
  submissionHub,
  submissionRules,
  submissionPrepare,
} from "../data/deck-content";

const ease = [0.16, 1, 0.3, 1] as const;

const columns = [
  { label: "A · Equipo en el hub", items: submissionHub },
  { label: "B · Reglas", items: submissionRules },
  { label: "C · Envío final", items: submissionPrepare },
];

export function SlideSubmit() {
  return (
    <SlideFrame kicker="Envío" variant="grid-alt">
      <div className="flex flex-col">
        <motion.h2
          className="max-w-[24ch] font-display text-[60px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Cómo enviar <span className="text-accent">tu proyecto</span>
        </motion.h2>

        <div className="mt-10 grid grid-cols-3 gap-6">
          {columns.map((col, ci) => (
            <motion.div
              key={col.label}
              className="flex flex-col border border-border bg-surface px-7 py-7"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 + ci * 0.12, ease }}
            >
              <span className="font-mono text-[0.82rem] tracking-[0.16em] uppercase text-accent">
                {col.label}
              </span>
              <span className="mt-6 h-px w-full bg-border" />
              <ul className="mt-6 flex flex-col gap-4">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[2px] text-accent">&rarr;</span>
                    <span className="font-display text-[0.98rem] leading-snug text-fg-2">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="mt-8 font-mono text-[0.78rem] tracking-[0.12em] uppercase text-fg-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55, ease }}
        >
          Equipos de 4–5 · un envío final por equipo · mismo email de Luma en el hub
        </motion.p>
      </div>
    </SlideFrame>
  );
}
