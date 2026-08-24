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
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = listRef.current;
    if (!root) return;
    const links = root.querySelectorAll<HTMLElement>("a[data-slug]");
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        const slug = hit?.target.getAttribute("data-slug");
        if (slug) setActive(slug);
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: 0.15 },
    );
    links.forEach((n) => io.observe(n));
    return () => io.disconnect();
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
