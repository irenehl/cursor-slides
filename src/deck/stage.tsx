import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { SLIDE_HEIGHT, SLIDE_WIDTH } from "./types";

/**
 * Renders children onto a fixed {@link SLIDE_WIDTH} x {@link SLIDE_HEIGHT}
 * canvas, then uniformly scales that canvas to fit the available viewport.
 * This guarantees each slide's content always "fits the format" regardless of
 * screen size — slides are authored in absolute px against the fixed canvas.
 */
export function Stage({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const compute = () => {
      const { width, height } = frame.getBoundingClientRect();
      const next = Math.min(width / SLIDE_WIDTH, height / SLIDE_HEIGHT);
      setScale(next > 0 ? next : 1);
    };

    compute();
    const observer = new ResizeObserver(compute);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="relative flex h-full w-full items-center justify-center">
      <div
        className="relative overflow-hidden bg-bg shadow-[0_40px_120px_-40px_rgba(0,0,0,0.7)]"
        style={{
          width: SLIDE_WIDTH,
          height: SLIDE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>
    </div>
  );
}
