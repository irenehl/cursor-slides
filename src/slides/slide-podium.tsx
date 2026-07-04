import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { podium, podiumProjection, podiumFooter } from "../data/deck-content";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlidePodium() {
  return (
    <SlideFrame kicker="Podio" variant="grid-alt">
      <div className="flex flex-col">
        <div className="flex items-end justify-between">
          <motion.h2
            className="max-w-[20ch] font-display text-[58px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            Ganadores <span className="text-accent">generales</span>
          </motion.h2>

          <motion.span
            className="font-mono text-[0.78rem] tracking-[0.2em] uppercase text-fg-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease }}
          >
            Efectivo + créditos
          </motion.span>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-6">
          {podium.map((p, i) => (
            <motion.div
              key={p.place}
              className={`flex flex-col border px-7 py-7 ${
                i === 0 ? "border-accent/45 bg-accent/[0.06]" : "border-border bg-surface"
              }`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 + i * 0.1, ease }}
            >
              <span className="font-mono text-[0.78rem] tracking-[0.16em] uppercase text-fg-3">
                {p.place}
              </span>

              <span
                className={`mt-4 font-display text-[3rem] font-bold leading-none tracking-[-0.03em] ${
                  i === 0 ? "text-accent" : "text-fg"
                }`}
              >
                {p.total}
              </span>
              <span className="mt-2 font-mono text-[0.72rem] tracking-[0.08em] uppercase text-fg-4">
                {podiumProjection}
              </span>

              <span className="mt-8 h-px w-full bg-border" />

              <ul className="mt-6 flex flex-col gap-5">
                {p.items.map((item) => (
                  <li key={item.label} className="flex flex-col gap-1">
                    <span className="font-mono text-[0.72rem] tracking-[0.1em] uppercase text-fg-4">
                      {item.label}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-[1.5rem] font-semibold leading-none text-fg">
                        {item.amount}
                      </span>
                      {item.detail && (
                        <span className="font-mono text-[0.78rem] text-fg-3">{item.detail}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="mt-8 font-mono text-[0.78rem] tracking-[0.08em] text-fg-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55, ease }}
        >
          {podiumFooter}
        </motion.p>
      </div>
    </SlideFrame>
  );
}
