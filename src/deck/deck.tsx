import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide-react";

import { Stage } from "./stage";
import { ThemeToggle } from "./theme-toggle";
import type { SlideDefinition } from "./types";

const NEXT_KEYS = new Set(["ArrowRight", "ArrowDown", "PageDown", " ", "Spacebar"]);
const PREV_KEYS = new Set(["ArrowLeft", "ArrowUp", "PageUp"]);

export function Deck({ slides }: { slides: SlideDefinition[] }) {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  const total = slides.length;
  const current = slides[index];

  const go = useCallback(
    (delta: number) => {
      setIndex((prev) => Math.min(Math.max(prev + delta, 0), total - 1));
    },
    [total],
  );

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (NEXT_KEYS.has(e.key)) {
        e.preventDefault();
        go(1);
      } else if (PREV_KEYS.has(e.key)) {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        setIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setIndex(total - 1);
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === "t" || e.key === "T") {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, total, toggleFullscreen, resolvedTheme, setTheme]);

  const SlideComponent = current.Component;

  return (
    <div className="relative flex h-dvh w-screen flex-col overflow-hidden bg-bg px-4 py-4 sm:px-10 sm:py-8">
      <div className="grain" aria-hidden />

      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <Stage>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.008 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              <SlideComponent />
            </motion.div>
          </AnimatePresence>
        </Stage>
      </div>

      {/* Top-right controls */}
      <div className="pointer-events-auto absolute right-4 top-4 z-50 flex items-center gap-2 sm:right-10 sm:top-8">
        <span className="hidden font-mono text-[0.7rem] tracking-[0.18em] uppercase text-fg-4 sm:inline">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <ThemeToggle />
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
          title="Pantalla completa (F)"
          className="flex h-10 w-10 items-center justify-center border border-border bg-bg-raised/80 text-fg-2 backdrop-blur-sm transition-colors duration-200 hover:border-accent/50 hover:text-accent"
        >
          {isFullscreen ? (
            <Minimize className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Maximize className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Side arrows */}
      <button
        type="button"
        onClick={() => go(-1)}
        disabled={index === 0}
        aria-label="Slide anterior"
        className="absolute left-2 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-border bg-bg-raised/70 text-fg-2 backdrop-blur-sm transition-colors duration-200 hover:border-accent/50 hover:text-accent disabled:pointer-events-none disabled:opacity-25 sm:left-3"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        disabled={index === total - 1}
        aria-label="Slide siguiente"
        className="absolute right-2 top-1/2 z-50 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-border bg-bg-raised/70 text-fg-2 backdrop-blur-sm transition-colors duration-200 hover:border-accent/50 hover:text-accent disabled:pointer-events-none disabled:opacity-25 sm:right-3"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
      </button>

      {/* Bottom progress dots */}
      <div className="absolute bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 border border-border bg-bg-raised/70 px-4 py-2 backdrop-blur-sm sm:bottom-4">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Ir a ${slide.title}`}
            aria-current={i === index}
            title={slide.title}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-accent" : "w-1.5 bg-fg-6 hover:bg-fg-4"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
