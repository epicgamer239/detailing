import { PageHero } from "@/components/PageHero";
import { towns } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Service Area | Loudoun and Fairfax County",
  description: "Mobile detailing across Loudoun County and Fairfax County, including Ashburn, Leesburg, Sterling, Herndon, and Reston.",
  path: "/service-area",
  image: "/images/work/full-detail.jpg",
});

const featuredTowns = towns.filter((town) =>
  ["ashburn", "leesburg", "sterling", "herndon", "reston"].includes(town.slug),
);

export default function Page() {
  return (
    <main id="main">
      <PageHero
        title="Where We Detail."
        lead="Fully mobile across Loudoun County and Fairfax County, including Ashburn, Leesburg, Sterling, Herndon and Reston. Pick your town, or ask if you are nearby."
        image="/images/work/full-detail.jpg"
        imageAlt=""
      />
      <section className="section sa-grid">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2>Ashburn to Reston.</h2>
            <p className="section-head__lead">We come to your driveway. Same standard, same hand work, same products, wherever you are on our route.</p>
          </div>
          <div className="sa-grid__items">
            {featuredTowns.map((town, index) => (
              <a href={`/service-area/${town.slug}`} className="sa-card" data-reveal key={town.slug}>
                <span className="sa-card__num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="sa-card__title">{town.name}</h3>
                <p className="sa-card__blurb">{town.blurb}</p>
                <span className="sa-card__cta">See Detailing in {town.name} <span className="btn__arrow">&rarr;</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2 className="cta-band__title">Don't See Your Town?</h2>
          <p className="cta-band__sub">Reach out anyway. If you are within range of our normal route we will come to you.</p>
          <div className="cta-band__buttons">
            <a href="tel:+17039361803" className="btn btn--accent btn--large">Call (703) 936-1803</a>
            <a href="/contact" className="btn btn--ghost btn--large">Send a Message</a>
          </div>
        </div>
      </section>
    </main>
  );
}
