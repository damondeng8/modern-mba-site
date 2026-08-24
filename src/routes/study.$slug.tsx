import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { FilmCard } from "@/components/film-card";
import { SiteFooter } from "@/components/site-footer";
import {
  CATEGORY_LABEL,
  STUDIES,
  stillSrc,
  studyBySlug,
  youtubeEmbed,
  youtubeUrl,
} from "@/lib/studies";

export const Route = createFileRoute("/study/$slug")({
  loader: ({ params }) => {
    const study = studyBySlug(params.slug);
    if (!study) throw notFound();
    return { study };
  },
  notFoundComponent: NotFoundStudy,
  component: StudyPage,
});

function NotFoundStudy() {
  return (
    <main className="sheet not-found">
      <p className="kicker">Case studies</p>
      <h1 className="section-title">That case is not on this shelf.</h1>
      <Link to="/cases" className="watch-link on-paper">
        Back to the case studies
      </Link>
    </main>
  );
}

function StudyPage() {
  const { study } = Route.useLoaderData();
  const related = STUDIES.filter(
    (s) => s.slug !== study.slug && (s.category === study.category || Boolean(s.original) === Boolean(study.original)),
  ).slice(0, 4);

  return (
    <main>
      <section className="study-hero">
        <img src={stillSrc(study)} alt="" />
        <div className="scrim" />
        <div className="inner">
          <p className="kicker">
            {CATEGORY_LABEL[study.category]} · {study.minutes} min
            {study.original ? " · Original" : ""}
          </p>
          <h1 className="section-title is-wide">{study.title}</h1>
          {study.kicker ? <p className="hero-lede">{study.kicker}</p> : null}
        </div>
      </section>

      <section className="sheet">
        <div className="section study-stack">
          <div className="study-player">
            <iframe
              src={youtubeEmbed(study.youtubeId)}
              title={study.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {study.thesis?.length ? (
            <div className="prose-study">
              <p className="kicker">The thesis</p>
              {study.thesis.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          ) : null}

          {study.stats?.length ? (
            <div className="stat-grid">
              {study.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          ) : null}

          {study.figures?.length ? (
            <div>
              <p className="kicker">By the numbers</p>
              <ol className="figure-list">
                {study.figures.map((f) => (
                  <li key={f.n + f.title}>
                    <span className="takeaway-num">{f.n}</span>
                    <div>
                      <strong>{f.title}</strong>
                      <p>{f.caption}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {study.takeaways?.length ? (
            <div>
              <p className="kicker">Key takeaways</p>
              <ol className="takeaway-list">
                {study.takeaways.map((t, i) => (
                  <li key={i}>
                    <span className="takeaway-num">{String(i + 1).padStart(2, "0")}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {study.source ? <p className="study-source">{study.source}</p> : null}

          <a
            className="watch-link on-paper"
            href={youtubeUrl(study.youtubeId)}
            target="_blank"
            rel="noreferrer"
          >
            Watch on YouTube · {study.minutes} min
          </a>
        </div>
      </section>

      <section className="sheet-mist">
        <div className="section">
          <div className="section-head">
            <div>
              <p className="kicker">More from the catalog</p>
              <h2 className="section-title">Related studies</h2>
            </div>
            <Link to="/cases" className="watch-link on-paper">
              All case studies
            </Link>
          </div>
          <div className="film-grid">
            {related.map((s) => (
              <FilmCard key={s.slug} study={s} />
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
