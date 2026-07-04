import { motion } from "motion/react";
import { MapPin } from "lucide-react";

import { SlideFrame } from "./slide-frame";
import { agenda, submissionDeadline, venue } from "../data/deck-content";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideLogistics() {
  return (
    <SlideFrame kicker="Logística">
      <div className="flex flex-col">
        <motion.h2
          className="max-w-[24ch] font-display text-[60px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Dónde, cuándo <span className="text-accent">y la fecha límite</span>
        </motion.h2>

        <motion.div
          className="mt-8 flex items-center justify-between border border-accent/45 bg-accent/[0.05] px-9 py-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease }}
        >
          <div className="flex flex-col">
            <span className="font-mono text-[0.78rem] tracking-[0.2em] uppercase text-accent">
              Cierran los envíos
            </span>
            <span className="mt-1 font-display text-[1.25rem] leading-tight text-fg-2">
              {submissionDeadline.note}
            </span>
          </div>
          <div className="text-right">
            <span className="font-display text-[2.6rem] font-bold leading-none tracking-[-0.02em] text-fg">
              {submissionDeadline.when}
            </span>
            <span className="mt-1 block font-mono text-[0.8rem] tracking-[0.14em] uppercase text-fg-3">
              {submissionDeadline.place}
            </span>
          </div>
        </motion.div>

        <div className="mt-8 grid grid-cols-[1.5fr_1fr] gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-mono text-[0.78rem] tracking-[0.2em] uppercase text-fg-4">
              Agenda · ventana continua 4–5 Jul
            </span>
            {agenda.map((a, i) => (
              <motion.div
                key={a.title}
                className="flex gap-5 border border-border bg-surface px-6 py-4"
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease }}
              >
                <span className="min-w-[104px] font-mono text-[0.9rem] font-medium leading-tight text-accent">
                  {a.when}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-display text-[1.15rem] font-semibold leading-tight text-fg">
                    {a.title}
                  </span>
                  <span className="font-display text-[0.98rem] leading-snug text-fg-2">
                    {a.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="flex flex-col justify-center border border-border bg-surface px-8 py-8"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease }}
          >
            <span className="font-mono text-[0.78rem] tracking-[0.2em] uppercase text-fg-4">
              Sede
            </span>
            <MapPin className="mt-6 h-9 w-9 text-accent" strokeWidth={1.5} />
            <span className="mt-4 font-display text-[1.7rem] font-semibold leading-tight text-fg">
              {venue.name}
            </span>
            <span className="mt-2 font-mono text-[0.85rem] tracking-[0.1em] uppercase text-fg-3">
              {venue.city}
            </span>
          </motion.div>
        </div>
      </div>
    </SlideFrame>
  );
}
