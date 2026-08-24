import { SPONSORS } from "@/lib/studies";

export function SponsorsBlock() {
  return (
    <section className="sponsors-band">
      <div className="section">
        <div className="sponsors-head">
          <h2>Sponsors</h2>
          <p className="kicker">From 2023</p>
        </div>
        <ul className="sponsor-grid">
          {SPONSORS.map((s) => (
            <li key={s.slug} className={"invert" in s ? "is-invert" : undefined}>
              <img src={`/sponsors/${s.slug}.png`} alt={s.name} />
            </li>
          ))}
        </ul>
        <div className="sponsors-foot" id="contact">
          <a
            className="sponsors-cta"
            href="mailto:x@modern-mba.com?subject=Working%20with%20Modern%20MBA"
          >
            Work with us
          </a>
        </div>
      </div>
    </section>
  );
}
