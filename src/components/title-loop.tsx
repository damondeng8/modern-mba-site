import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Link } from "@tanstack/react-router";
import type { Study } from "@/lib/studies";
import { stillSrc } from "@/lib/studies";
import { easeOut } from "@/lib/motion";

export function TitleLoop({ studies }: { studies: Study[] }) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(studies[0]?.slug ?? "");

  useEffect(() => {
    setActive(studies[0]?.slug ?? "");
  }, [studies]);

  useEffect(() => {
    if (window.matchMedia("(min-width: 821px) and (hover: hover) and (pointer: fine)").matches) return;
    const root = listRef.current;
    if (!root) return;
    const links = Array.from(root.querySelectorAll<HTMLElement>("a[data-slug]"));
    let frame = 0;

    const selectNearestTitle = () => {
      frame = 0;
      const centerY = window.innerHeight / 2;
      const nearest = links.reduce<{ distance: number; slug: string } | null>((best, link) => {
        const rect = link.getBoundingClientRect();
        const slug = link.dataset.slug;
        if (!slug) return best;
        const distance = Math.abs(rect.top + rect.height / 2 - centerY);
        return !best || distance < best.distance ? { distance, slug } : best;
      }, null);
      if (nearest) setActive(nearest.slug);
    };

    const scheduleSelection = () => {
      if (!frame) frame = window.requestAnimationFrame(selectNearestTitle);
    };

    selectNearestTitle();
    window.addEventListener("scroll", scheduleSelection, { passive: true });
    window.addEventListener("resize", scheduleSelection);
    return () => {
      window.removeEventListener("scroll", scheduleSelection);
      window.removeEventListener("resize", scheduleSelection);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [studies]);

  const current = studies.find((s) => s.slug === active) ?? studies[0];

  if (studies.length === 0) {
    return <p className="intro-body">Nothing in this shelf yet.</p>;
  }

  return (
    <div className="title-loop">
      <aside className="title-loop-still" aria-hidden="true">
        <div className="title-loop-frame">
          <AnimatePresence initial={false}>
            {current ? (
              <motion.img
                key={current.slug}
                src={stillSrc(current)}
                alt=""
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15, ease: easeOut } }}
                transition={{ duration: 0.28, ease: easeOut }}
              />
            ) : null}
          </AnimatePresence>
          {current ? <span className="title-loop-badge">{current.title}</span> : null}
        </div>
      </aside>

      <ul className="title-loop-list" ref={listRef}>
        {studies.map((s) => {
          const on = s.slug === current?.slug;
          return (
            <li key={s.slug}>
              <Link
                to="/study/$slug"
                params={{ slug: s.slug }}
                data-slug={s.slug}
                data-active={on ? "true" : undefined}
                onMouseEnter={() => setActive(s.slug)}
                onFocus={() => setActive(s.slug)}
              >
                <span className="title-loop-name">{s.title}</span>
                <sup>{s.minutes}</sup>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
