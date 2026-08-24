import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";

function splitSentences(text: string) {
  return text
    .split(/(?<=[.;])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

export function IntroArticle({ text }: { text: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const sentences = useMemo(() => splitSentences(text), [text]);
  const total = useMemo(
    () => sentences.reduce((n, s) => n + s.length, 0),
    [sentences],
  );
  const [progress, setProgress] = useState(reduce ? 1 : 0);

  useEffect(() => {
    if (reduce) {
      setProgress(1);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;

    let raf = 0;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const span = Math.max(1, el.offsetHeight - window.innerHeight);
      setProgress(clamp(-r.top / span, 0, 1));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduce]);

  let cursor = 0;
  const revealed = Math.floor(progress * total + 0.0001);

  return (
    <section
      className="sheet-fog intro-band"
      ref={sectionRef}
      style={{ "--intro-beats": Math.max(3, sentences.length) } as CSSProperties}
    >
      <div className="intro-sticky">
        <div className="section intro-section">
          <div className="intro-article">
            {sentences.map((sentence) => {
              const start = cursor;
              cursor += sentence.length;
              return (
                <p key={start} className="intro-line">
                  {Array.from(sentence).map((ch, i) => (
                    <span key={i} data-on={start + i < revealed ? "true" : undefined}>
                      {ch}
                    </span>
                  ))}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
