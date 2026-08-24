import { useEffect } from "react";
import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { IntroArticle } from "@/components/intro-article";
import { AudienceBlock } from "@/components/audience-block";
import { CatalogBlock } from "@/components/catalog-block";
import { Hero } from "@/components/hero";
import { OriginalsBlock } from "@/components/originals-block";
import { SiteFooter } from "@/components/site-footer";
import { SponsorsBlock } from "@/components/sponsors-block";
import { INTRO } from "@/lib/studies";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    const id = hash.replace(/^#/, "");
    if (!id) return;
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <main>
      <Hero />
      <IntroArticle text={INTRO.body} />
      <CatalogBlock />
      <OriginalsBlock />
      <AudienceBlock />
      <SponsorsBlock />
      <SiteFooter />
    </main>
  );
}
