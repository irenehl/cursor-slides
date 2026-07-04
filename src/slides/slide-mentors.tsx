import { motion } from "motion/react";

import { SlideFrame } from "./slide-frame";
import { mentorSlugs } from "../data/deck-content";
import { staffNameFromSlug, staffPhoto } from "../data/staff-photos";

const ease = [0.16, 1, 0.3, 1] as const;

export function SlideMentors() {
  return (
    <SlideFrame kicker="Mentores">
      <div className="flex flex-col">
        <motion.div
          className="mb-8 flex items-end justify-between"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <h2 className="font-display text-[68px] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-fg">
            Los <span className="text-accent">mentores</span>
          </h2>
          <p className="max-w-[34ch] text-right font-display text-[1.2rem] leading-[1.5] text-fg-3">
            Builders con experiencia real acompañando a cada equipo, hora por hora.
          </p>
        </motion.div>

        <ul className="grid grid-cols-9 gap-x-5 gap-y-6">
          {mentorSlugs.map((slug, i) => (
            <motion.li
              key={slug}
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.15 + i * 0.02, ease }}
            >
              <div className="h-[104px] w-[104px] overflow-hidden border border-border bg-bg-raised">
                <img
                  src={staffPhoto(slug)}
                  alt={staffNameFromSlug(slug)}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <span className="w-full truncate text-center font-mono text-[0.62rem] tracking-[0.04em] text-fg-3">
                {staffNameFromSlug(slug)}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </SlideFrame>
  );
}
