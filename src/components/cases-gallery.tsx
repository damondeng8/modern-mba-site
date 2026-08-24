import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { CATEGORIES, CATEGORY_LABEL, filterStudies, stillSrc } from "@/lib/studies";
import { easeOut } from "@/lib/motion";

export function CasesGallery({ initial = "all" }: { initial?: string }) {
  const [filter, setFilter] = useState(initial);
  const reduce = useReducedMotion();
  const studies = useMemo(() => filterStudies(filter), [filter]);

  return (
    <section className="sheet cases-page" id="cases">
      <div className="section cases-section">
        <div className="cases-head">
          <p className="kicker">Case studies</p>
          <div className="filter-row" role="tablist" aria-label="Video types">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                data-active={filter === c.id ? "true" : undefined}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
                <span className="count">{c.published}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="cases-grid"
            initial={reduce ? false : { opacity: 0, transform: "translateY(10px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={reduce ? undefined : { opacity: 0, transform: "translateY(-8px)", transition: { duration: 0.15 } }}
            transition={{ duration: 0.32, ease: easeOut }}
          >
            {studies.map((s, i) => (
              <Link
                key={s.slug}
                to="/study/$slug"
                params={{ slug: s.slug }}
                className="cases-card"
              >
                <div className="cases-still">
                  <img
                    src={stillSrc(s)}
                    alt=""
                    width={1280}
                    height={720}
                    loading={i < 6 ? "eager" : "lazy"}
                  />
                </div>
                <h3>{s.title}</h3>
                <p>
                  {CATEGORY_LABEL[s.category]}
                  <span> · {s.minutes} min</span>
                  {s.views ? <span> · {s.views}</span> : null}
                </p>
              </Link>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
