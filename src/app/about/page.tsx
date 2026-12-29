import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { business } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About AJ Car Detailing | Ashburn, Virginia",
  description: "AJ Car Detailing was founded in March 2026 in Ashburn by a 16-year-old student. One detailer, mobile across Loudoun and Fairfax County.",
  path: "/about",
  image: "/images/work/hero-detail-03.jpg",
});

export default function Page() {
  return (
    <main id="main">
      <section className="page-hero" aria-label="About hero">
        <div className="page-hero__media">
          <video src="/videos/hero-detail-03.mp4" autoPlay muted loop playsInline preload="auto" poster="/images/work/hero-detail-03.jpg" data-autoplay-video aria-hidden="true" />
          <div className="page-hero__veil" />
        </div>
        <div className="container page-hero__inner">
          <h1 className="page-hero__title">One Detailer.<br /><span className="page-hero__accent">Every Car.</span></h1>
          <p className="page-hero__lead">When you reach out, AJ shows up. Same hands on every job, same standard every time.</p>
        </div>
      </section>

      <section className="section story">
        <div className="container story__layout">
          <div className="story__copy" data-reveal>
            <h2>Started With A Bucket. Built On Obsession.</h2>
            <p>AJ Car Detailing was founded in March 2026 by a 16-year-old student in Ashburn. I wanted to turn a real interest in cars into a business that treats one vehicle at a time.</p>
            <p>I still do the work myself. The best part is the moment a customer sees the vehicle finished. Every car gets treated like it is the only one today.</p>
            <Link href="/contact" className="btn btn--accent btn--large">Get a Free Quote <span className="btn__arrow">&rarr;</span></Link>
          </div>
          <div className="story__media" data-reveal>
            <img src="/images/work/on-site.jpg" alt="Black truck after a full AJ exterior detail" width={900} height={1200} loading="lazy" />
            <div className="story__media-badge">
              <span>Ashburn, Virginia</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <h2>The Standard Is The Standard.</h2>
          </div>
          <div className="values__grid">
            <div className="value-card" data-reveal>
              <h4>We Come To You</h4>
              <p>Fully mobile across Ashburn, Leesburg, Sterling, Herndon and Reston. Driveway, workplace, home.</p>
            </div>
            <div className="value-card" data-reveal>
              <h4>Showroom Quality Finish</h4>
              <p>Every car treated like our own. Hand washed, hand finished. No shortcuts.</p>
            </div>
            <div className="value-card" data-reveal>
              <h4>Premium Products</h4>
              <p>Professional-grade chemicals and microfibers, brought to your driveway.</p>
            </div>
            <div className="value-card" data-reveal>
              <h4>Real Local Owner</h4>
              <p>AJ runs every job personally. You deal directly with the detailer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <div className="stats-section__grid">
            <div className="stat-block" data-reveal>
              <span className="stat-block__value">{business.googleRating}</span>
              <span className="stat-block__label">Google rating</span>
            </div>
            <div className="stat-block" data-reveal>
              <span className="stat-block__value">{business.googleReviewCount}</span>
              <span className="stat-block__label">Google reviews</span>
            </div>
            <div className="stat-block" data-reveal>
              <span className="stat-block__value">Ashburn</span>
              <span className="stat-block__label">Based in Virginia</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section areas">
        <div className="container areas__layout">
          <div data-reveal>
            <h2>Mobile Across Ashburn, Leesburg, Sterling, Herndon &amp; Reston.</h2>
            <p>Based in Ashburn. On the road every week across Leesburg, Sterling, Herndon, Reston and back. If you are in the area, we can get to you.</p>
          </div>
          <ul className="areas__list">
            <li data-reveal>Ashburn</li>
            <li data-reveal>Leesburg</li>
            <li data-reveal>Sterling</li>
            <li data-reveal>Herndon</li>
            <li data-reveal>Reston</li>
          </ul>
        </div>
      </section>

      <section id="contact-cta" className="section contact-cta">
        <div className="container">
          <div className="contact-cta__layout">
            <div className="contact-cta__copy" data-reveal>
              <h2>Ready When You Are.</h2>
              <p>Send the vehicle details and AJ will follow up with a quote. Most quotes go out the same day.</p>
              <ul className="contact-cta__list">
                <li><span className="contact-cta__label">Call or Text</span><a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a></li>
                <li><span className="contact-cta__label">Email</span><a href={`mailto:${business.email}`}>{business.email}</a></li>
                <li><span className="contact-cta__label">Hours</span><span>{business.hoursWeekday}<br />{business.hoursWeekend}</span></li>
              </ul>
            </div>
            <div data-reveal>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
