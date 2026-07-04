import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { ThemedLogoImg } from "../lib/themed-logo";
import { sponsorTracks } from "../data/deck-content";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideTracks() {
  return (
    <SlideFrame kicker="Tracks" variant="grid-alt">
      <div className="flex flex-col">
        <motion.h2
          className="max-w-[24ch] font-display text-[60px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Tracks de <span className="text-accent">sponsors</span>
        </motion.h2>

        <motion.p
          className="mt-4 font-mono text-[0.78rem] tracking-[0.2em] uppercase text-fg-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15, ease }}
        >
          Premio por miembro
        </motion.p>

        <div className="mt-10 flex flex-col gap-5">
          {sponsorTracks.map((t, i) => (
            <motion.div
              key={t.id}
              className="flex items-center gap-6 border border-border bg-surface px-8 py-5"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease }}
            >
              <span className="min-w-[100px] font-display text-[2.4rem] font-bold leading-none tracking-[-0.02em] text-accent">
                {t.amount}
              </span>
              <div className="flex flex-col gap-1">
                {t.lightSrc && (
                  <ThemedLogoImg
                    lightSrc={t.lightSrc}
                    darkSrc={t.darkSrc}
                    alt=""
                    className="h-[20px] w-auto max-w-[110px] object-contain object-left"
                  />
                )}
                <span className="font-display text-[1.2rem] font-medium leading-tight text-fg">
                  {t.title}
                </span>
                <span className="font-mono text-[0.78rem] tracking-[0.05em] text-fg-3">
                  {t.perk}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
