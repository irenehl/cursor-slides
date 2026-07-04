import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { ThemedLogoImg } from "../lib/themed-logo";
import { prizeHeadlines, participantCredits } from "../data/deck-content";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlidePrizes() {
  return (
    <SlideFrame kicker="Premios">
      <div className="flex flex-col">
        <motion.h2
          className="max-w-[22ch] font-display text-[56px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Créditos <span className="text-accent">desde el día uno</span>
        </motion.h2>

        <div className="mt-8 grid grid-cols-[1fr_1fr] gap-6">
          {prizeHeadlines.map((h, i) => (
            <motion.div
              key={h.label}
              className="flex flex-col border border-accent/40 bg-accent/[0.05] px-9 py-7"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.1, ease }}
            >
              <span className="font-display text-[72px] font-bold leading-none tracking-[-0.03em] text-accent">
                {h.value}
              </span>
              <span className="mt-4 font-display text-[1.35rem] font-medium text-fg">{h.label}</span>
              <span className="mt-1 font-mono text-[0.8rem] tracking-[0.08em] uppercase text-fg-3">
                {h.sublabel}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="mt-9 font-mono text-[0.8rem] tracking-[0.2em] uppercase text-fg-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4, ease }}
        >
          Todos los participantes reciben · por builder
        </motion.p>

        <div className="mt-6 grid grid-cols-4 gap-3">
          {participantCredits.map((c, i) => (
            <motion.div
              key={c.id}
              className="flex flex-col gap-2 border border-border bg-surface px-5 py-4"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.45 + i * 0.04, ease }}
            >
              <div className="flex items-center justify-between gap-2">
                {c.lightSrc ? (
                  <ThemedLogoImg
                    lightSrc={c.lightSrc}
                    darkSrc={c.darkSrc}
                    alt={c.name}
                    className="h-[18px] w-auto max-w-[96px] object-contain object-left"
                  />
                ) : (
                  <span className="font-display text-[1rem] font-semibold text-fg">{c.name}</span>
                )}
                <span className="shrink-0 font-mono text-[0.9rem] font-medium text-accent">{c.value}</span>
              </div>
              <span className="font-display text-[0.9rem] leading-tight text-fg-2">{c.perk}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
