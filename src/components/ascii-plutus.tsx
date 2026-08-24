import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { startAsciiField } from "@/lib/ascii-field";

export function AsciiPlutus() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const field = fieldRef.current;
    if (!canvas || !field || reduce) return;

    let stopField: (() => void) | undefined;
    const start = () => {
      stopField = startAsciiField({
        canvas,
        src: "/stills/plutus.jpg",
        background: "#000",
        ink: "#e6e6e6",
        skipDark: 8,
        fit: "right",
        reduce: false,
        onReady: () => field.classList.add("is-enhanced"),
      });
    };

    const idle = window.requestIdleCallback?.(start, { timeout: 800 });
    const timer = idle === undefined ? window.setTimeout(start, 150) : undefined;

    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      if (timer !== undefined) window.clearTimeout(timer);
      stopField?.();
    };
  }, [reduce]);

  return (
    <div className="hero-ascii" aria-hidden="true" ref={fieldRef}>
      <picture className="hero-ascii-poster">
        <source media="(max-width: 800px)" srcSet="/stills/plutus-ascii.png" />
        <img
          src="/stills/plutus-ascii-desktop.png"
          alt=""
          width={640}
          height={900}
          fetchPriority="high"
        />
      </picture>
      <canvas ref={canvasRef} />
    </div>
  );
}
