import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import {
  business,
  faqs,
  featuredServices,
  photoFocus,
  priceLabel,
  smartWash,
  workClips,
} from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AJ Car Detailing | Mobile Auto Detailing in Ashburn, Virginia",
  description:
    "AJ Car Detailing in Ashburn, Virginia. Interior, exterior, and paint correction for Loudoun and Fairfax County. Request a free quote.",
  path: "/",
  image: "/images/work/hero-main.jpg",
});

const homeFaqs = faqs.filter((item) =>
  [
    "What areas do you service?",
    "Do you offer mobile detailing?",
    "Are the listed prices final?",
    "What is the Smart Wash Program?",
    "What are your hours?",
    "How do I request a quote?",
  ].includes(item.q),
);

export default function Page() {
  return (
    <main id="main">
      <section className="hero" aria-label="AJ Car Detailing hero">
        <div className="hero__media">
          <video
            className="hero__video is-active"
            src="/videos/hero-main.mp4"
            poster="/images/work/hero-main.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            data-autoplay-video
            aria-hidden="true"
          />
          <div className="hero__veil" />
        </div>
        <div className="hero__inner container">
          <img
            src="/images/aj-car-detailing-logo.png"
            alt="AJ Car Detailing, mobile auto detailing in Ashburn, Virginia"
            className="hero__logo"
            width={900}
            height={320}
          />
          <h1>Premium Auto Detailing in Loudoun &amp; Fairfax County</h1>
          <div className="hero__meta" aria-label="Areas served">
            <span className="hero__meta-item">Ashburn</span>
            <span className="hero__meta-item">Leesburg</span>
            <span className="hero__meta-item">Sterling</span>
            <span className="hero__meta-item">Herndon</span>
            <span className="hero__meta-item">Reston</span>
          </div>
          <p className="hero__lede">
            AJ Car Detailing restores and maintains vehicles with careful interior detailing, exterior detailing, and paint correction. Every car is treated as if it were our own.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--ghost hero__cta-btn">
              Get a Free Quote <span className="btn__arrow">&rarr;</span>
            </a>
            <Link href="/services" className="btn btn--ghost hero__cta-btn">
              View Services <span className="btn__arrow">&rarr;</span>
            </Link>
          </div>
        </div>
        <a href="#services" className="hero__scroll" aria-label="Scroll to services">
          <span>Scroll</span>
          <svg width="14" height="22" viewBox="0 0 14 22" fill="none" aria-hidden="true">
            <path d="M7 1v20m0 0L1 15m6 6l6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>

      <div className="strip" aria-hidden="true">
        <div className="strip__track">
          {[0, 1].map((copy) => (
            <div className="strip__group" key={copy}>
              <span>Mobile Detailing</span><i className="strip__dot" />
              <span>Paint Correction</span><i className="strip__dot" />
              <span>Smart Wash Program</span><i className="strip__dot" />
              <span>Hand Wash</span><i className="strip__dot" />
              <span>Interior Restoration</span><i className="strip__dot" />
              <span>Ashburn · Leesburg · Sterling · Herndon · Reston</span><i className="strip__dot" />
            </div>
          ))}
        </div>
      </div>

      <section id="services" className="section services">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2>Packages that match the car in front of us.</h2>
            <p className="section-head__lead">
              Starting prices are for a sedan, coupe, or hatchback. Each larger vehicle-size category adds $20. Paint correction is quoted after the paint is inspected.
            </p>
          </div>
          <div className="services__grid services__grid--packages">
            {featuredServices.map((service) => (
              <Link className="service-card" href={`/services/${service.slug}`} data-reveal key={service.slug}>
                <div className="service-card__media">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" width={800} height={600} style={{ objectPosition: photoFocus(service.image) }} />
                </div>
                <div className="service-card__body">
                  <h3 className="service-card__title">{service.name}</h3>
                  <p className="service-card__price">{priceLabel(service)}</p>
                  <p className="service-card__desc">{service.summary}</p>
                  <span className="service-card__link">Learn More <span className="btn__arrow">&rarr;</span></span>
                </div>
              </Link>
            ))}
            <Link className="service-card" href="/services/paint-correction" data-reveal>
              <div className="service-card__media">
                <img src="/images/work/paint-correction.jpg" alt="Dark Mercedes-Benz paint showing clear reflections of a building" loading="lazy" width={800} height={600} style={{ objectPosition: photoFocus("/images/work/paint-correction.jpg") }} />
              </div>
              <div className="service-card__body">
                <h3 className="service-card__title">Paint Correction</h3>
                <p className="service-card__price">Custom quote</p>
                <p className="service-card__desc">Machine polishing to reduce swirls, oxidation, and light clear-coat scratches. An inspection comes before the price.</p>
                <span className="service-card__link">Learn More <span className="btn__arrow">&rarr;</span></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="statement statement--stats" aria-label="AJ Car Detailing by the numbers">
        <div className="container">
          <div className="statement__inner" data-reveal>
            <div className="statement__stats">
              <div className="stat" data-reveal>
                <span className="stat__value">{business.googleRating}</span>
                <span className="stat__label">Google rating</span>
              </div>
              <div className="stat" data-reveal>
                <span className="stat__value">{business.googleReviewCount}</span>
                <span className="stat__label">Google reviews</span>
              </div>
              <div className="stat" data-reveal>
                <span className="stat__value">Ashburn</span>
                <span className="stat__label">Based in Virginia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section smart-wash" id="smart-wash">
        <div className="container smart-wash__layout">
          <div className="smart-wash__copy" data-reveal>
            <h2>Keep the finish. Skip the reset.</h2>
            <p>
              The Smart Wash Program is recurring monthly interior and exterior maintenance for customers who have already purchased one of our interior or exterior detailing packages. The first detail does the heavy work. Monthly visits keep the cabin clean and the paint cared for, so the vehicle does not slide back to a full restoration.
            </p>
            <ul className="smart-wash__points">
              <li>Interior and exterior maintenance in one monthly visit</li>
              <li>Built for cars that have already been detailed by AJ</li>
              <li>A simpler way to protect the time and money already spent</li>
            </ul>
            <div className="smart-wash__actions">
              <Link href="/contact?services=smart-wash" className="btn btn--accent btn--large">
                Ask About Smart Wash <span className="btn__arrow">&rarr;</span>
              </Link>
              <a href={`tel:${business.phoneTel}`} className="btn btn--outline btn--large">
                Call {business.phoneDisplay}
              </a>
            </div>
          </div>
          <aside className="smart-wash__price" data-reveal>
            <p className="smart-wash__kicker">Monthly maintenance</p>
            <p className="smart-wash__amount">From ${smartWash.price}</p>
            <p className="smart-wash__unit">per month</p>
            <p>Interior and exterior. Starting price for a sedan, coupe, or hatchback. Larger vehicles add $20 per size category.</p>
          </aside>
        </div>
      </section>

      <section className="section work">
        <div className="container container--wide">
          <div className="section-head section-head--center" data-reveal>
            <h2>The Receipts.</h2>
            <p className="section-head__lead">Every clip is a real Ashburn-area vehicle. Tap a clip to play or pause.</p>
          </div>
          <div className="work__grid">
            {workClips.slice(0, 8).map((clip) => (
              <figure className="work-card" data-reveal data-video-toggle key={clip.src}>
                <video
                  className="work-card__video"
                  src={clip.src}
                  poster={clip.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  data-inview-play
                />
                <figcaption className="work-card__caption">
                  <span className="work-card__label">{clip.label}</span>
                  <span className="work-card__play" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="work__cta" data-reveal>
            <Link href="/gallery" className="btn btn--dark btn--large">
              See More Work <span className="btn__arrow">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section why">
        <div className="container">
          <div className="why__layout">
            <div className="why__head" data-reveal>
              <h2>Built On Detail. Run By A Detailer.</h2>
              <p>This is a one-person, fully mobile shop based in Ashburn. You talk to the person doing the work on your vehicle.</p>
              <Link href="/about" className="btn btn--outline-dark">About AJ <span className="btn__arrow">&rarr;</span></Link>
            </div>
            <div className="why__list">
              <div className="why-item" data-reveal>
                <div>
                  <h4>We Come To You</h4>
                  <p>Fully mobile across Ashburn, Leesburg, Sterling, Herndon and Reston. Driveway, workplace, or home.</p>
                </div>
              </div>
              <div className="why-item" data-reveal>
                <div>
                  <h4>Showroom Quality Finish</h4>
                  <p>Every car treated like our own. Hand washed, hand finished, no shortcuts.</p>
                </div>
              </div>
              <div className="why-item" data-reveal>
                <div>
                  <h4>Premium Products</h4>
                  <p>Professional-grade chemicals and microfibers, brought to your driveway.</p>
                </div>
              </div>
              <div className="why-item" data-reveal>
                <div>
                  <h4>Real Local Owner</h4>
                  <p>AJ runs every job personally. You deal directly with the detailer.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2>Good Questions, Straight Answers.</h2>
          </div>
          <div className="faq__list">
            {homeFaqs.map((item, index) => (
              <details className="faq-item" open={index === 0} data-reveal key={item.q}>
                <summary className="faq-item__q">
                  <span>{item.q}</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <p className="faq-item__a">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="container">
          <div className="contact__layout">
            <div className="contact__copy" data-reveal>
              <h2>Tell us about the vehicle.</h2>
              <p>No calendar and no payment on this site. Call, text, or send the form and AJ replies with a quote.</p>
              <ul className="contact__list">
                <li>
                  <span className="contact__label">Call or Text</span>
                  <a href={`tel:${business.phoneTel}`} className="contact__value">{business.phoneDisplay}</a>
                </li>
                <li>
                  <span className="contact__label">Email</span>
                  <a href={`mailto:${business.email}`} className="contact__value">{business.email}</a>
                </li>
                <li>
                  <span className="contact__label">Hours</span>
                  <span className="contact__value contact__value--sm">{business.hoursWeekday}<br />{business.hoursWeekend}</span>
                </li>
                <li>
                  <span className="contact__label">Areas Served</span>
                  <span className="contact__value contact__value--sm">Ashburn, Leesburg, Sterling, Herndon &amp; Reston</span>
                </li>
              </ul>
            </div>
            <div className="contact__form-wrap" data-reveal>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
