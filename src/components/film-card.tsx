import { Link } from "@tanstack/react-router";
import type { Study } from "@/lib/studies";
import { CATEGORY_LABEL, stillSrc } from "@/lib/studies";

export function FilmCard({ study, eager }: { study: Study; eager?: boolean }) {
  return (
    <Link to="/study/$slug" params={{ slug: study.slug }} className="film-card group">
      <div className="still">
        <img
          src={stillSrc(study)}
          alt=""
          width={1280}
          height={720}
          loading={eager ? "eager" : "lazy"}
        />
      </div>
      <div className="meta">
        <div>
          {study.original ? <span className="chip">Original</span> : null}
        </div>
        <h3 className="title">{study.title}</h3>
        <p className="sub">
          {CATEGORY_LABEL[study.category]} · {study.minutes} min
          {study.views ? ` · ${study.views}` : ""}
        </p>
      </div>
    </Link>
  );
}
