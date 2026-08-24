import { AsciiPlutus } from "@/components/ascii-plutus";
import { INTRO, STUDIES, youtubeUrl } from "@/lib/studies";

const featured = STUDIES[0];

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <AsciiPlutus />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-copy">
        <p className="kicker">{INTRO.kicker}</p>
        <h1>
          {INTRO.title[0]}
          <br />
          {INTRO.title[1]}
        </h1>
        <div className="hero-meta">
          <p className="hero-lede">{INTRO.lede}</p>
          <div>
            <a
              className="now-playing"
              href={youtubeUrl(featured.youtubeId)}
              target="_blank"
              rel="noreferrer"
            >
              <span className="now-playing-label">
                Now playing
                <span className="ext" aria-hidden="true">
                  ↗
                </span>
              </span>
              <strong>{featured.title}</strong>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
