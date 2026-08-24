import { useCallback, useEffect, useRef, useState } from "react";
import { FilmCard } from "@/components/film-card";
import { ORIGINALS_COPY, STUDIES } from "@/lib/studies";

const originals = STUDIES.filter((s) => s.original);

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      {dir === "prev" ? (
        <path d="M10.2 2.4 4.6 8l5.6 5.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      ) : (
        <path d="M5.8 2.4 11.4 8l-5.6 5.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      )}
    </svg>
  );
}

export function OriginalsBlock() {
  const scroller = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 12,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 12,
    });
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const move = (dir: -1 | 1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".film-card");
    const step = card ? card.getBoundingClientRect().width + 8 : el.clientWidth * 0.72;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="sheet-dark" id="originals">
      <div className="section">
        <div className="section-head">
          <div>
            <p className="kicker">{ORIGINALS_COPY.kicker}</p>
            <h2 className="section-title">{ORIGINALS_COPY.title}</h2>
          </div>
          <p className="intro-body">{ORIGINALS_COPY.body}</p>
        </div>

        <div className="carousel">
          <button
            type="button"
            className="carousel-btn is-prev"
            aria-label="Previous original"
            disabled={edge.start}
            onClick={() => move(-1)}
          >
            <Chevron dir="prev" />
          </button>
          <div
            className="h-scroll"
            ref={scroller}
            aria-label="Original documentaries"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                move(1);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                move(-1);
              }
            }}
          >
            {originals.map((s, i) => (
              <FilmCard key={s.slug} study={s} eager={i < 3} />
            ))}
          </div>
          <button
            type="button"
            className="carousel-btn is-next"
            aria-label="Next original"
            disabled={edge.end}
            onClick={() => move(1)}
          >
            <Chevron dir="next" />
          </button>
        </div>

        <div className="pillars">
          {ORIGINALS_COPY.pillars.map((p) => (
            <div className="pillar" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
