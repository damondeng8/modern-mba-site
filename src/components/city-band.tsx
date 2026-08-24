import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { easeOut } from "@/lib/motion";

const CITIES = [
  { id: "new-york", name: "New York", still: "/stills/skyline-new-york.jpg", tone: "light" },
  { id: "chicago", name: "Chicago", still: "/stills/skyline-chicago.jpg", tone: "dark" },
  { id: "tokyo", name: "Tokyo", still: "/stills/skyline-tokyo.jpg", tone: "dark" },
  { id: "shenzhen", name: "Shenzhen", still: "/stills/skyline-shenzhen.jpg", tone: "light" },
  { id: "los-angeles", name: "Los Angeles", still: "/stills/skyline-los-angeles.jpg", tone: "light" },
  { id: "san-francisco", name: "San Francisco", still: "/stills/skyline-san-francisco.jpg", tone: "dark" },
  { id: "dallas", name: "Dallas", still: "/stills/skyline-dallas.jpg", tone: "light" },
] as const;

export function CityBand() {
  const [active, setActive] = useState<(typeof CITIES)[number]["id"]>(CITIES[0].id);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const wasInView = useRef(false);
  const held = useRef<(typeof CITIES)[number]["id"] | null>(null);
  const reduce = useReducedMotion();
  const current = CITIES.find((c) => c.id === active) ?? CITIES[0];

  useEffect(() => {
    CITIES.forEach((c) => {
      const img = new Image();
      img.decoding = "async";
      img.src = c.still;
      img.decode?.().catch(() => {});
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextInView = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        if (!wasInView.current && nextInView) setActive(CITIES[0].id);
        wasInView.current = nextInView;
        setInView(nextInView);
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduce) return;

    const t = window.setInterval(() => {
      if (held.current) return;
      setActive((id) => {
        const i = CITIES.findIndex((c) => c.id === id);
        return CITIES[(i + 1) % CITIES.length].id;
      });
    }, 3000);
    return () => window.clearInterval(t);
  }, [inView, reduce]);

  const hold = (id: (typeof CITIES)[number]["id"]) => {
    held.current = id;
    setActive(id);
  };

  const release = () => {
    held.current = null;
  };

  return (
    <section
      ref={sectionRef}
      className="city-band"
      data-tone={current.tone}
      aria-label="Boots on the ground"
    >
      <div className="city-band-media" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={current.id}
            className="city-band-still"
            src={current.still}
            alt=""
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.15, ease: easeOut } }}
            transition={{ duration: 0.45, ease: easeOut }}
          />
        </AnimatePresence>
      </div>
      <div className="city-band-scrim" aria-hidden="true" />
      <div className="city-band-copy">
        <h2 className="city-band-title">Boots on the ground</h2>
        <ul className="city-gallery" onMouseLeave={release}>
          {CITIES.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                data-active={c.id === current.id ? "true" : undefined}
                onMouseEnter={() => hold(c.id)}
                onFocus={() => hold(c.id)}
                onBlur={release}
                onClick={() => hold(c.id)}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
