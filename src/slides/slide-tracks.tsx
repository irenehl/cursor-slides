import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { ThemedLogoImg } from "../lib/themed-logo";
import { sponsorTracks, podium } from "../data/deck-content";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideTracks() {
  return (
    <SlideFrame kicker="Tracks & Podio" variant="grid-alt">
      <div className="flex flex-col">
        <motion.h2
          className="max-w-[24ch] font-display text-[60px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Tracks de sponsors <span className="text-accent">&</span> podio general
        </motion.h2>

        <div className="mt-8 grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[0.78rem] tracking-[0.2em] uppercase text-fg-4">
              Tracks · premio por miembro
            </span>
            {sponsorTracks.map((t, i) => (
              <motion.div
                key={t.id}
                className="flex items-center gap-5 border border-border bg-surface px-6 py-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease }}
              >
                <span className="min-w-[92px] font-display text-[2.1rem] font-bold leading-none tracking-[-0.02em] text-accent">
                  {t.amount}
                </span>
                <div className="flex flex-col gap-1">
                  {t.lightSrc && (
                    <ThemedLogoImg
                      lightSrc={t.lightSrc}
                      darkSrc={t.darkSrc}
                      alt=""
                      className="h-[18px] w-auto max-w-[100px] object-contain object-left"
                    />
                  )}
                  <span className="font-display text-[1.05rem] font-medium leading-tight text-fg">
                    {t.title}
                  </span>
                  <span className="font-mono text-[0.78rem] tracking-[0.05em] text-fg-3">
                    {t.perk}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-mono text-[0.78rem] tracking-[0.2em] uppercase text-fg-4">
              Ganadores generales · efectivo por equipo
            </span>
            {podium.map((p, i) => (
              <motion.div
                key={p.place}
                className={`flex items-center gap-5 border px-6 py-4 ${
                  i === 0 ? "border-accent/45 bg-accent/[0.06]" : "border-border bg-surface"
                }`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease }}
              >
                <span
                  className={`min-w-[92px] font-display text-[2.1rem] font-bold leading-none tracking-[-0.02em] ${
                    i === 0 ? "text-accent" : "text-fg"
                  }`}
                >
                  {p.cash}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[0.78rem] tracking-[0.14em] uppercase text-fg-3">
                    {p.place}
                  </span>
                  {p.perks.map((perk) => (
                    <span key={perk} className="font-display text-[1rem] leading-tight text-fg-2">
                      {perk}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          className="mt-7 font-mono text-[0.78rem] tracking-[0.08em] text-fg-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.55, ease }}
        >
          Los créditos por miembro se multiplican por el tamaño del equipo; el efectivo es por equipo.
        </motion.p>
      </div>
    </SlideFrame>
  );
}
