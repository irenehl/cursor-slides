import { motion } from "motion/react";

import { ThemedLogoImg } from "../lib/themed-logo";
import type { SponsorLogo } from "../data/sponsors";

interface LogoGridProps {
  logos: SponsorLogo[];
  columns: number;
  /** Logo box height in px on the 1600x900 canvas. */
  cellHeight?: number;
}

export function LogoGrid({ logos, columns, cellHeight = 96 }: LogoGridProps) {
  return (
    <ul
      className="grid gap-4"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {logos.map((logo, i) => (
        <motion.li
          key={logo.id}
          className="group flex items-center justify-center border border-border bg-surface px-6 transition-[border-color,background] duration-300 hover:border-accent/35 hover:bg-accent/[0.03]"
          style={{ height: cellHeight }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 + i * 0.03, ease: [0.16, 1, 0.3, 1] }}
        >
          <ThemedLogoImg
            lightSrc={logo.lightSrc}
            darkSrc={logo.darkSrc}
            invertInLightMode={logo.invertInLightMode}
            alt={logo.label}
            className="max-h-[56%] w-auto max-w-[78%] object-contain opacity-85 transition-opacity duration-200 group-hover:opacity-100"
          />
        </motion.li>
      ))}
    </ul>
  );
}
