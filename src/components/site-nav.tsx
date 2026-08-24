import { useLayoutEffect, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/cn";

const HOME_NAV_MODE_KEY = "modern-mba-home-nav-mode";

function readHomeNavMode() {
  try {
    return window.sessionStorage.getItem(HOME_NAV_MODE_KEY);
  } catch {
    return null;
  }
}

function writeHomeNavMode(mode: "hero" | "pill") {
  try {
    window.sessionStorage.setItem(HOME_NAV_MODE_KEY, mode);
  } catch {
    // The measured DOM state still works when storage is unavailable.
  }
}

function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionLink({
  id,
  pathname,
  hash,
  children,
}: {
  id: "about" | "contact";
  pathname: string;
  hash: string;
  children: string;
}) {
  const navigate = useNavigate();
  const h = hash.replace(/^#/, "");
  const onHome = pathname === "/";

  return (
    <Link
      to="/"
      hash={id}
      resetScroll={false}
      data-active={onHome && h === id ? "true" : undefined}
      onClick={(e) => {
        if (!onHome) return;
        e.preventDefault();
        jumpTo(id);
        void navigate({ to: "/", hash: id, replace: true, resetScroll: false });
      }}
    >
      {children}
    </Link>
  );
}

function NavLinks({ pathname, hash }: { pathname: string; hash: string }) {
  return (
    <>
      <SectionLink id="about" pathname={pathname} hash={hash}>
        About
      </SectionLink>
      <SectionLink id="contact" pathname={pathname} hash={hash}>
        Contact
      </SectionLink>
      <Link
        to="/cases"
        data-active={pathname === "/cases" || pathname.startsWith("/study") ? "true" : undefined}
      >
        Case studies
      </Link>
    </>
  );
}

export function SiteNav() {
  const { pathname, hash } = useRouterState({
    select: (s) => ({ pathname: s.location.pathname, hash: s.location.hash }),
  });
  const onHome = pathname === "/";
  const onStudy = pathname.startsWith("/study");
  const [overHero, setOverHero] = useState(onHome);
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState(false);
  const pill = mobile || !(onHome && overHero);
  useLayoutEffect(() => {
    const query = window.matchMedia("(max-width: 640px)");
    const apply = () => setMobile(query.matches);

    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useLayoutEffect(() => {
    setOpen(false);
    if (!onHome) {
      setOverHero(false);
      return;
    }

    let hero: HTMLElement | null = null;
    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let firstFrame = 0;
    let secondFrame = 0;

    const measure = () => {
      if (!hero?.isConnected) return;
      const r = hero.getBoundingClientRect();
      const nextOverHero = r.bottom > window.innerHeight * 0.45;
      setOverHero(nextOverHero);
      writeHomeNavMode(nextOverHero ? "hero" : "pill");
    };

    const restore = () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      firstFrame = window.requestAnimationFrame(() => {
        connectHero();
        measure();
        secondFrame = window.requestAnimationFrame(measure);
      });
    };

    const connectHero = () => {
      if (hero?.isConnected) return true;

      const nextHero = document.querySelector<HTMLElement>(".hero");
      if (!nextHero) return false;

      observer?.disconnect();
      hero = nextHero;
      observer = new IntersectionObserver(measure, {
        threshold: [0, 0.25, 0.45, 0.75, 1],
      });
      observer.observe(hero);
      mutationObserver?.disconnect();
      measure();
      return true;
    };

    if (readHomeNavMode() === "pill") {
      setOverHero(false);
    }

    if (!connectHero()) {
      mutationObserver = new MutationObserver(() => {
        if (connectHero()) restore();
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    restore();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", restore);
    window.addEventListener("pageshow", restore);
    window.addEventListener("popstate", restore);
    document.addEventListener("visibilitychange", restore);
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      observer?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", restore);
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("popstate", restore);
      document.removeEventListener("visibilitychange", restore);
    };
  }, [onHome, pathname]);

  return (
    <header className={cn("site-nav", pill ? "is-pill" : "is-hero", open && "is-open")}>
      <div
        className="nav-stack"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <Link
          to="/"
          className="wordmark"
          onClick={(e) => {
            if (!pill && !open && window.matchMedia("(hover: none)").matches) {
              e.preventDefault();
              setOpen(true);
              return;
            }
            if (onHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          Modern MBA
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <div className="nav-links-inner">
            <NavLinks pathname={pathname} hash={hash} />
          </div>
        </nav>
      </div>

      <div className="nav-bar">
        <nav className="nav-slot is-left" aria-label="About and contact">
          <div className="nav-slot-inner">
            <SectionLink id="about" pathname={pathname} hash={hash}>
              About
            </SectionLink>
            <SectionLink id="contact" pathname={pathname} hash={hash}>
              Contact
            </SectionLink>
          </div>
        </nav>
        <Link
          to="/"
          className="wordmark"
          onClick={(e) => {
            if (onHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          Modern MBA
        </Link>
        <nav className="nav-slot is-right" aria-label="Case studies">
          <div className="nav-slot-inner">
            <Link to="/cases" data-active={pathname === "/cases" || onStudy ? "true" : undefined}>
              Case studies
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
