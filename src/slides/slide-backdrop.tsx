import { externalSponsors, localSponsors } from "../data/sponsors";

const COLUMNS = 6;
const ROWS = 7;
const HERO_COLS = 4;
const HERO_ROWS = 2;

// Every sponsor once, minus Cursor (already the hero mark at the center).
// The 6x7 grid (42 cells) minus the 4x2 hero (8 cells) leaves 34 cells, so the
// wall fills without spilling into an implicit row (which would scroll).
const sponsors = [...externalSponsors, ...localSponsors].filter((s) => s.id !== "cursor");

const heroColumn = `${(COLUMNS - HERO_COLS) / 2 + 1} / span ${HERO_COLS}`;
const heroRow = `${Math.floor((ROWS - HERO_ROWS) / 2) + 1} / span ${HERO_ROWS}`;

// Per-logo scale tweaks so visually small/large marks read evenly on the wall.
const logoScale: Record<string, number> = {
  rcns: 0.72,
  n8n: 1.4,
};

export function SlideBackdrop() {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden" data-poster-bg>
      <div className="poster-bg__base" />
      <div className="poster-bg__glow" />
      <div className="poster-bg__vignette" />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <div
          className="grid min-h-0 flex-1 gap-x-6 gap-y-2 px-14 pt-10 pb-4"
          style={{
            gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
            gridAutoFlow: "dense",
          }}
        >
          <div
            className="flex flex-col items-center justify-center gap-4"
            style={{ gridColumn: heroColumn, gridRow: heroRow }}
          >
            <img src="/sponsors/cursor-dark.svg" alt="Cursor" className="h-[68px] w-auto" />
            <span className="font-mono text-[0.95rem] tracking-[0.3em] uppercase text-white/75">
              San Salvador <span className="text-accent">|</span> 24H Buildathon
            </span>
          </div>

          {sponsors.map((sponsor) => (
            <div key={sponsor.id} className="flex items-center justify-center">
              <img
                src={sponsor.darkSrc ?? sponsor.lightSrc}
                alt={sponsor.label}
                className="max-h-[46%] w-auto max-w-[80%] object-contain opacity-85"
                style={logoScale[sponsor.id] ? { transform: `scale(${logoScale[sponsor.id]})` } : undefined}
              />
            </div>
          ))}
        </div>

        <div
          className="flex shrink-0 items-center justify-between px-14 py-4"
          style={{
            background:
              "linear-gradient(90deg, #cc3d00 0%, #ff4b00 35%, #ff7a2b 70%, #ff4b00 100%)",
          }}
        >
          <span className="font-mono text-[0.8rem] tracking-[0.24em] uppercase text-black/85">
            Cursor Buildathon · El Salvador
          </span>
          <span className="font-mono text-[0.8rem] tracking-[0.24em] uppercase text-black/85">
            4–5 Jul 2026 · UFG · San Salvador
          </span>
          <span className="flex items-center gap-3 font-mono text-[0.8rem] tracking-[0.24em] uppercase text-black/85">
            Powered by
            <img src="/sponsors/ailabs-dark.svg" alt="AiLabs" className="h-[18px] w-auto invert" />
          </span>
        </div>
      </div>
    </div>
  );
}
