import { useMemo, useState } from "react";
import { TitleLoop } from "@/components/title-loop";
import { CATEGORIES, filterStudies } from "@/lib/studies";

export function CatalogBlock({ initial = "latest" }: { initial?: string }) {
  const [filter, setFilter] = useState(initial);
  const studies = useMemo(() => filterStudies(filter), [filter]);

  return (
    <section className="sheet" id="catalog">
      <div className="section title-loop-section">
        <div className="filter-row" role="tablist" aria-label="Case study types">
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
        <TitleLoop studies={studies} />
      </div>
    </section>
  );
}
