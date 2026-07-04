export type SlideVariant = "grid" | "grid-alt" | "poster" | "plain";

/** Shared decorative backgrounds so every slide feels part of the same deck. */
export function SlideBackground({ variant }: { variant: SlideVariant }) {
  if (variant === "poster") {
    return (
      <div className="absolute inset-0" data-poster-bg aria-hidden>
        <div className="poster-bg__base" />
        <div className="poster-bg__bloom" />
        <div className="poster-bg__glow" />
        <div className="poster-bg__vignette" />
      </div>
    );
  }

  if (variant === "plain") {
    return <div className="absolute inset-0 bg-bg" aria-hidden />;
  }

  const base = variant === "grid-alt" ? "bg-bg-alt" : "bg-bg";
  return (
    <div className={`absolute inset-0 ${base}`} aria-hidden>
      <div className="absolute inset-0 bg-grid mask-radial-center opacity-60" />
      <div className="absolute inset-x-0 top-0 h-[45%] glow-top-center opacity-70" />
    </div>
  );
}
