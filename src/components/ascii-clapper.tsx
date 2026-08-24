import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { startAsciiField } from "@/lib/ascii-field";

export function AsciiClapper() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startAsciiField({
      canvas,
      src: "/stills/clapper.jpg",
      background: "#ececec",
      ink: "#1a1a1a",
      skipLight: 214,
      invert: true,
      fit: "center",
      reduce: !!reduce,
    });
  }, [reduce]);

  return (
    <div className="intro-ascii" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
