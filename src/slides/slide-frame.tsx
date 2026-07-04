import type { ReactNode } from "react";
import { motion } from "motion/react";

import { SlideBackground, type SlideVariant } from "./slide-background";

interface SlideFrameProps {
  kicker: string;
  variant?: SlideVariant;
  /** When true (poster background), force light-on-dark chrome regardless of theme. */
  onDark?: boolean;
  footnote?: string;
  children: ReactNode;
}

export function SlideFrame({
  kicker,
  variant = "grid",
  onDark = false,
  footnote = "El Salvador · 2026",
  children,
}: SlideFrameProps) {
  const mutedText = onDark ? "text-white/45" : "text-fg-4";
  const ruleColor = onDark ? "bg-white/15" : "bg-border";

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden">
      <SlideBackground variant={variant} />

      <div className="relative z-10 flex flex-1 flex-col px-[120px] py-[80px]">
        <motion.header
          className="flex items-start justify-between"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="tag">{kicker}</span>
          <span className={`h-px w-24 translate-y-3 ${ruleColor}`} />
        </motion.header>

        <div className="flex flex-1 flex-col justify-center py-[48px]">{children}</div>

        <footer className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`font-mono text-[0.75rem] tracking-[0.22em] uppercase ${mutedText}`}>
              Cursor SV
            </span>
            <span className="text-accent">&rarr;</span>
            <span
              className={`font-mono text-[0.75rem] tracking-[0.22em] ${
                onDark ? "text-white/70" : "text-fg-2"
              }`}
            >
              AiLabs
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className={`h-px w-16 ${ruleColor}`} />
            <span className={`font-mono text-[0.72rem] tracking-[0.22em] uppercase ${mutedText}`}>
              {footnote}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
