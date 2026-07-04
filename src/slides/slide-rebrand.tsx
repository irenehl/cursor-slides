import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { SlideFrame } from "./slide-frame";
import { ThemedLogoImg } from "../lib/themed-logo";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideRebrand() {
  return (
    <SlideFrame kicker="Evolución" variant="grid-alt">
      <div className="flex flex-col items-center text-center">
        <motion.p
          className="font-mono text-[1rem] tracking-[0.16em] uppercase text-fg-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          La comunidad creció, y con ella su nombre
        </motion.p>

        <div className="mt-14 flex w-full items-center justify-center gap-14">
          <motion.div
            className="flex min-w-[360px] flex-col items-center gap-4 border border-border bg-surface px-14 py-12"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
          >
            <span className="font-display text-[64px] font-bold uppercase leading-none tracking-[-0.02em] text-fg-3">
              Cursor <span className="text-fg-4">SV</span>
            </span>
            <span className="font-mono text-[0.75rem] tracking-[0.22em] uppercase text-fg-5">
              El comienzo
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.45, ease }}
          >
            <ArrowRight className="h-16 w-16 text-accent" strokeWidth={1.25} />
          </motion.div>

          <motion.div
            className="flex min-w-[360px] flex-col items-center gap-6 border border-accent/40 bg-accent/[0.04] px-14 py-12"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
          >
            <ThemedLogoImg
              lightSrc="/sponsors/ailabs-light.svg"
              darkSrc="/sponsors/ailabs-dark.svg"
              alt="AiLabs"
              className="h-[72px] w-auto"
            />
            <span className="font-mono text-[0.75rem] tracking-[0.22em] uppercase text-accent">
              Hoy
            </span>
          </motion.div>
        </div>

        <motion.p
          className="mt-16 max-w-[64ch] font-display text-[1.5rem] leading-[1.55] text-fg-2"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease }}
        >
          Misma gente, misma pasión — una identidad lista para lo que viene.
          <span className="text-fg"> AiLabs</span> es la comunidad convertida en plataforma.
        </motion.p>
      </div>
    </SlideFrame>
  );
}
