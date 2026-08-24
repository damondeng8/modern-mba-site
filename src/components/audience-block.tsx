import { AUDIENCE, EDUCATION, SOCIALS } from "@/lib/studies";
import { SocialIcon } from "@/components/social-icon";

export function AudienceBlock() {
  return (
    <>
      <section className="sheet-mist" id="audience">
        <div className="section">
          <div className="section-head">
            <div>
              <p className="kicker">Audience</p>
              <h2 className="section-title is-wide">{AUDIENCE.line}</h2>
            </div>
            <p className="intro-body">{AUDIENCE.citiesNote}</p>
          </div>

          <div className="stat-grid">
            {AUDIENCE.stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="audience-split">
            <div className="city-chart" aria-label={AUDIENCE.citiesCaption}>
              <p className="kicker">{AUDIENCE.citiesCaption}</p>
              {AUDIENCE.cities.map((c) => (
                <div className="city-bar" key={c.id} data-city={c.id}>
                  <span className="city-bar-name">{c.city}</span>
                  <span className="city-bar-track">
                    <span className="city-bar-fill" />
                  </span>
                  <span className="city-bar-n">{c.views}</span>
                </div>
              ))}
            </div>

            <div className="socials">
              <p className="kicker">Watch and follow</p>
              <ul className="social-list">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      <span className="social-icon">
                        <SocialIcon name={s.icon} />
                      </span>
                      <span className="social-meta">
                        <strong>{s.name}</strong>
                        <span>{s.handle}</span>
                      </span>
                      <span className="social-go">
                        {s.go}
                        <span className="ext" aria-hidden="true">
                          ↗
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a
                className="audience-cta"
                href="mailto:x@modern-mba.com?subject=Reaching%20the%20Modern%20MBA%20audience"
              >
                Reach this audience
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sheet" id="about">
        <EducationBlock />
      </section>
    </>
  );
}

export function EducationBlock() {
  return (
    <div className="section">
      <div className="section-head">
        <div>
          <p className="kicker">{EDUCATION.kicker}</p>
          <h2 className="section-title">{EDUCATION.title}</h2>
        </div>
        <p className="intro-body">{EDUCATION.body}</p>
      </div>

      <div className="classroom-grid">
        {EDUCATION.classrooms.map((shot) => (
          <a
            className="classroom"
            key={shot.src}
            href={shot.href}
            target="_blank"
            rel="noreferrer"
          >
            <img src={shot.src} alt={shot.alt} width={800} height={600} loading="lazy" />
            <span className="classroom-cap">{shot.caption}</span>
          </a>
        ))}
        {EDUCATION.institutions.map((s) => (
            <a
              className="classroom is-mark"
              key={s.slug}
              href={s.href}
              target="_blank"
              rel="noreferrer"
            >
              <img src={`/logos/${s.slug}.png`} alt="" width={200} height={150} loading="lazy" />
              <span className="classroom-cap">{s.name}</span>
            </a>
          ))}
      </div>
    </div>
  );
}
