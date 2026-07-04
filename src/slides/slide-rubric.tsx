import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { rubricCriteria, rubricBonuses } from "../data/deck-content";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideRubric() {
  return (
    <SlideFrame kicker="Rúbrica" variant="grid-alt">
      <div className="flex flex-col">
        <div className="flex items-end justify-between">
          <motion.h2
            className="max-w-[20ch] font-display text-[58px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            Cómo se <span className="text-accent">evalúa</span>
          </motion.h2>

          <motion.div
            className="flex flex-col items-end"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease }}
          >
            <span className="font-display text-[52px] font-bold leading-none tracking-[-0.03em] text-fg">
              100<span className="text-accent">pts</span>
            </span>
            <span className="font-mono text-[0.75rem] tracking-[0.16em] uppercase text-fg-4">
              Build in public · Be the best
            </span>
          </motion.div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-5">
          {rubricCriteria.map((c, i) => (
            <motion.div
              key={c.id}
              className={`flex flex-col border px-7 py-6 ${
                i === 0 ? "border-accent/45 bg-accent/[0.05]" : "border-border bg-surface"
              }`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 + i * 0.1, ease }}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-[1.5rem] font-semibold leading-tight text-fg">
                  {c.title}
                </h3>
                <span
                  className={`font-display text-[2rem] font-bold leading-none tracking-[-0.02em] ${
                    i === 0 ? "text-accent" : "text-fg"
                  }`}
                >
                  {c.weight}%
                </span>
              </div>

              <p className="mt-4 font-display text-[0.98rem] leading-snug text-fg-2">
                {c.tagline}
              </p>

              <ul className="mt-5 flex flex-col gap-3">
                {c.points.map((p) => (
                  <li key={p.label} className="flex items-start gap-3">
                    <span className="min-w-[34px] font-mono text-[0.9rem] font-medium text-accent">
                      {p.pts}
                    </span>
                    <span className="font-display text-[0.98rem] leading-snug text-fg-2">
                      {p.label}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-6 flex items-center gap-6 border border-border bg-surface px-7 py-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5, ease }}
        >
          <span className="font-mono text-[0.78rem] tracking-[0.18em] uppercase text-fg-4">
            Bonos
          </span>
          <div className="flex flex-1 flex-wrap items-center gap-x-8 gap-y-2">
            {rubricBonuses.map((b) => (
              <span key={b.label} className="flex items-center gap-2">
                <span className="font-mono text-[1rem] font-medium text-accent">{b.pts}</span>
                <span className="font-display text-[1.05rem] text-fg-2">{b.label}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
