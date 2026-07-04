import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { deckStats, type DeckStat } from "../data/deck-content";
import { useCountUp } from "./use-count-up";

const ease = [0.16, 1, 0.3, 1] as const;

function StatBlock({ stat, delay }: { stat: DeckStat; delay: number }) {
  const value = useCountUp(stat.value);

  return (
    <motion.div
      className="flex flex-col border border-border bg-surface px-10 py-12"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease }}
    >
      <span className="font-display text-[92px] font-bold leading-none tracking-[-0.03em] text-fg tabular-nums">
        {stat.prefix}
        {value.toLocaleString("es-SV")}
        <span className="text-accent">{stat.suffix}</span>
      </span>
      <span className="mt-6 font-display text-[1.6rem] font-medium text-fg">{stat.label}</span>
      <span className="mt-2 font-mono text-[0.85rem] tracking-[0.08em] text-fg-3">
        {stat.sublabel}
      </span>
    </motion.div>
  );
}

export function SlideStats() {
  return (
    <SlideFrame kicker="En números" variant="grid-alt">
      <div className="flex flex-col">
        <motion.h2
          className="max-w-[24ch] font-display text-[72px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          El impacto, <span className="text-accent">medido</span>
        </motion.h2>

        <div className="mt-12 grid grid-cols-3 gap-6">
          {deckStats.map((stat, i) => (
            <StatBlock key={stat.label} stat={stat} delay={0.2 + i * 0.12} />
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
