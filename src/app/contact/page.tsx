import { HoursList } from "@/components/HoursList";
import { QuoteForm } from "@/components/QuoteForm";
import { business } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact AJ Car Detailing | Free Quote",
  description: "Call (703) 936-1803, email ajcardetailz@gmail.com, or send a quote request. No payment or booking on this site.",
  path: "/contact",
  image: "/images/work/hero-main.jpg",
});

export default function Page() {
  return (
    <main id="main">
      <section className="page-hero" aria-label="Contact hero">
        <div className="page-hero__media">
          <img src="/images/work/hero-main.jpg" alt="" />
        </div>
        <div className="page-hero__veil" />
        <div className="container page-hero__inner">
          <h1 className="page-hero__title">Talk To AJ.</h1>
          <p className="page-hero__lead">Call, text, email, or send a message. Nothing is booked or paid on this site.</p>
        </div>
      </section>

      <section className="section contact-page">
        <div className="container contact-page__layout">
          <div className="contact-page__info" data-reveal>
            <h2>Serving Ashburn, Leesburg, Sterling, Herndon &amp; Reston</h2>
            <ul className="contact-page__list">
              <li>
                <span className="contact-page__label">Call or Text</span>
                <a href={`tel:${business.phoneTel}`} className="contact-page__value">{business.phoneDisplay}</a>
              </li>
              <li>
                <span className="contact-page__label">Email</span>
                <a href={`mailto:${business.email}`} className="contact-page__value">{business.email}</a>
              </li>
              <li>
                <span className="contact-page__label">Service Area</span>
                <span className="contact-page__value contact-page__value--sm">Ashburn, Leesburg, Sterling, Herndon &amp; Reston</span>
              </li>
              <li>
                <span className="contact-page__label">Hours</span>
                <HoursList className="contact-page__value contact-page__value--sm hours-list" />
              </li>
            </ul>
          </div>
          <div className="contact-page__form-wrap" data-reveal>
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="contact-map" aria-label="Map">
        <iframe src="https://www.google.com/maps?q=Ashburn%2C%20Virginia&output=embed" title="Map of Ashburn, Virginia" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </section>

      <section className="cta-band">
        <div className="container cta-band__inner">
          <h2 className="cta-band__title">Ready To Get Detailed?</h2>
          <div className="cta-band__buttons">
            <a href={`tel:${business.phoneTel}`} className="btn btn--accent btn--large">Call {business.phoneDisplay}</a>
            <a href="#quote" className="btn btn--ghost btn--large">Get a Free Quote</a>
          </div>
        </div>
      </section>
    </main>
  );
}
