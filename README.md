# Cursor SV → AiLabs — Slides

A presentation deck telling the story of the community, from **Cursor SV** to **AiLabs**.

Built with Vite + React + TypeScript + Tailwind v4, reusing the visual language of the
`cursor-buildathon-sv` site (tokens, fonts, accent, grain/glow, logo assets).

## Philosophy

There is **no slide engine**. Every slide is its own self-contained React component in
[`src/slides`](src/slides). A thin deck shell ([`src/deck`](src/deck)) only:

- renders the bespoke slide components in order (see [`src/slides/index.ts`](src/slides/index.ts)),
- handles navigation (keyboard, arrows, dots),
- scales each slide onto a fixed **1600×900 (16:9)** canvas so content always fits the format,
- provides a **light/dark theme toggle**.

## Controls

| Key | Action |
| --- | --- |
| `→` `↓` `Space` `PageDown` | Next slide |
| `←` `↑` `PageUp` | Previous slide |
| `Home` / `End` | First / last slide |
| `F` | Fullscreen |
| `T` | Toggle theme |

## Develop

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```

## Editing content

- Copy, stats and concept text: [`src/data/deck-content.ts`](src/data/deck-content.ts)
- Sponsor split (external vs local): [`src/data/sponsors.ts`](src/data/sponsors.ts)
- Mentor roster (headshots): [`src/data/staff-photos.ts`](src/data/staff-photos.ts)

> Some figures on the stats slide are marked `PLACEHOLDER` — replace them with the
> real numbers (credits raised, participant count, etc.).
