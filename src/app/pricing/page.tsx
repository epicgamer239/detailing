import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import {
  SIZE_INCREMENT,
  addons,
  exteriorCompare,
  interiorCompare,
  pageServices,
  photoFocus,
  priceLabel,
  quoteDisclaimer,
  services,
  smartWash,
  vehicles,
} from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Detailing Prices in Ashburn VA | Starting Packages",
  description: "Starting prices for basic and premium interior, exterior, and in-and-out details. Each larger vehicle-size category adds $20. Paint correction is a custom quote.",
  path: "/pricing",
});

const tables = [
  { id: "interior", rows: interiorCompare, basic: "Basic Interior · $119", premium: "Premium Interior · $199", caption: "Interior package comparison" },
  { id: "exterior", rows: exteriorCompare, basic: "Basic Exterior · $59", premium: "Premium Exterior · $99", caption: "Exterior package comparison" },
];

export default function PricingPage() {
  const priced = pageServices.filter((service) => service.category !== "specialty");
  const custom = pageServices.filter((service) => service.price == null);
  const prices = Object.fromEntries([
    ...services.filter((service) => service.category !== "addon").map((service) => [service.slug, service.price]),
    [smartWash.slug, smartWash.price],
  ]);
  const names = Object.fromEntries([
    ...services.map((service) => [service.slug, service.name]),
    [smartWash.slug, smartWash.name],
  ]);

  return (
    <main id="main">
      <PageHero
        title="Starting prices."
        accent="Not a final quote."
        lead="The number on a package is where the estimate starts for a sedan, coupe, or hatchback. Each larger vehicle-size category adds $20. Paint correction is priced after the vehicle is inspected."
        image="/images/work/full-detail.jpg"
        imageAlt=""
      />
      <section className="section services">
        <div className="container">
          <div className="services__grid services__grid--packages">
            {priced.map((service) => (
              <Link className="service-card" href={`/services/${service.slug}`} id={service.slug} key={service.slug}>
                <div className="service-card__media">
                  <img src={service.image} alt={service.imageAlt} width={800} height={600} style={{ objectPosition: photoFocus(service.image) }} />
                </div>
                <div className="service-card__body">
                  <p className="service-card__price">{priceLabel(service)}</p>
                  <h2 className="service-card__title">{service.name}</h2>
                  <p className="service-card__desc">{service.summary}</p>
                  <span className="service-card__link">See what is included</span>
                </div>
              </Link>
            ))}
            {custom.map((service) => (
              <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
                <div className="service-card__media">
                  <img src={service.image} alt={service.imageAlt} width={800} height={600} style={{ objectPosition: photoFocus(service.image) }} />
                </div>
                <div className="service-card__body">
                  <p className="service-card__price">Custom quote</p>
                  <h2 className="service-card__title">{service.name}</h2>
                  <p className="service-card__desc">{service.summary}</p>
                  <span className="service-card__link">Get a Free Quote</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="addon-row" id="smart-wash" style={{ marginTop: 28 }}>
            <h3>{smartWash.name}</h3>
            <p>{smartWash.summary} Starting at ${smartWash.price} per month. Each larger vehicle-size category adds ${SIZE_INCREMENT}.</p>
            <Link className="btn btn--outline-dark" href="/contact?services=smart-wash">Ask About Smart Wash</Link>
          </div>
          <div style={{ marginTop: 28 }}>
            {addons.map((service) => (
              <div className="addon-row" id={service.slug} key={service.slug}>
                <h3>{service.name}</h3>
                <p>{service.summary} The price is set in the quote, not added here.</p>
                <Link className="btn btn--outline-dark" href={`/contact?addons=${service.slug}`}>Add to a Quote</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" id="compare">
        <div className="container">
          <div className="section-head">
            <h2>Basic and Premium, side by side.</h2>
            <p className="section-head__lead">Basic is the right package for regular maintenance. Premium is the right package when the vehicle needs restoration. One is not a lesser version of the other.</p>
          </div>
          <div className="tabs" role="tablist">
            <button type="button" className="tab is-active" data-compare-tab="interior" role="tab" aria-selected="true">Interior</button>
            <button type="button" className="tab" data-compare-tab="exterior" role="tab" aria-selected="false">Exterior</button>
          </div>
          <p className="compare-scroll-hint">Swipe sideways to compare Basic and Premium.</p>
          {tables.map((table, index) => (
            <div className={`compare compare-panel${index === 0 ? " is-active" : ""}`} data-compare-panel={table.id} role="tabpanel" key={table.id}>
              <table>
                <caption>{table.caption}. A mark means the step is included.</caption>
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col">{table.basic}<br /><span style={{ fontWeight: 500 }}>Maintenance</span></th>
                    <th scope="col">{table.premium}<br /><span style={{ fontWeight: 500 }}>Deeper restoration</span></th>
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, rowIndex) => (
                    <tr key={`${table.id}-${rowIndex}-${row.name}`}>
                      <th scope="row">{row.name}</th>
                      <td><span className={row.basic ? "mark mark--yes" : "mark mark--no"} aria-label={row.basic ? "Included" : "Not included"}>{row.basic ? "Yes" : "—"}</span></td>
                      <td><span className={row.premium ? "mark mark--yes" : "mark mark--no"} aria-label={row.premium ? "Included" : "Not included"}>{row.premium ? "Yes" : "—"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--cream" id="estimate">
        <div className="container">
          <div className="section-head">
            <h2>See a starting price.</h2>
            <p className="section-head__lead">{quoteDisclaimer} Sedan, coupe, and hatchback use the published package price. Each larger size category adds ${SIZE_INCREMENT}. Paint correction stays on a custom quote until the vehicle is inspected.</p>
          </div>
          <form className="estimator" data-estimator data-prices={JSON.stringify(prices)} data-names={JSON.stringify(names)} action="/contact" method="get">
            <div>
              <fieldset>
                <legend>Vehicle</legend>
                <div className="choice-grid">
                  {vehicles.map((vehicle) => (
                    <label className="choice" key={vehicle.id}>
                      <input type="radio" name="vehicle" value={vehicle.id} data-label={vehicle.label} required />
                      <span>{vehicle.label}{vehicle.sizeStep ? ` · +$${vehicle.sizeStep * SIZE_INCREMENT}` : ""}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Service</legend>
                <div className="choice-grid">
                  {pageServices.map((service) => (
                    <label className="choice" key={service.slug}>
                      <input type="radio" name="services" value={service.slug} required />
                      <span>{service.name}</span>
                    </label>
                  ))}
                  <label className="choice">
                    <input type="radio" name="services" value={smartWash.slug} required />
                    <span>{smartWash.name}</span>
                  </label>
                </div>
              </fieldset>
              <fieldset>
                <legend>Additional services</legend>
                <div className="choice-grid">
                  {addons.map((service) => (
                    <label className="choice" key={service.slug}>
                      <input type="checkbox" name="addons" value={service.slug} />
                      <span>{service.name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="estimator__result">
              <p>Estimate only. Not a final quote.</p>
              <h3 data-estimate-price>Select a service</h3>
              <p data-estimate-detail>Starting prices use the published package rates. Each larger vehicle-size category adds ${SIZE_INCREMENT}.</p>
              <p>{quoteDisclaimer}</p>
              <button type="submit" className="btn btn--accent btn--large">Get a Free Quote</button>
            </div>
          </form>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
