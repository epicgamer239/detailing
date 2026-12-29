import Link from "next/link";
import { includedGroups, pageServices, photoFocus, priceLabel, workClips } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services & Work | AJ Car Detailing | Ashburn, VA",
  description: "Interior, exterior, in-and-out packages, and paint correction from AJ Car Detailing in Ashburn. Starting prices are listed with each service.",
  path: "/services",
  image: "/images/work/hero-detail-01.jpg",
});

export default function Page() {
  return (
    <main id="main">
      <section className="page-hero" aria-label="Services hero">
        <div className="page-hero__media">
          <video src="/videos/hero-detail-01.mp4" autoPlay muted loop playsInline preload="auto" poster="/images/work/hero-detail-01.jpg" data-autoplay-video aria-hidden="true" style={{ objectPosition: "18% 22%" }} />
          <div className="page-hero__veil" />
        </div>
        <div className="container page-hero__inner">
          <h1 className="page-hero__title">Every Service.<br /><span className="page-hero__accent">Every Detail.</span></h1>
          <p className="page-hero__lead">Basic and premium interior, exterior, and in-and-out packages, plus paint correction by inspection. Starting prices are for a sedan, coupe, or hatchback. Each larger vehicle-size category adds $20.</p>
          <Link href="/contact" className="btn btn--accent btn--large">Get a Free Quote <span className="btn__arrow">&rarr;</span></Link>
        </div>
      </section>

      <section className="section svc">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2>Pick Your Detail.</h2>
          </div>
          <div className="svc__list">
            {pageServices.map((service, index) => {
              const groups = includedGroups(service);
              const items = groups.flatMap((group) => group.items).slice(0, 6);
              return (
                <article className={`svc-row${index % 2 ? " svc-row--flip" : ""}`} data-reveal key={service.slug}>
                  <div className="svc-row__media">
                    <img src={service.image} alt={service.imageAlt} loading="lazy" width={900} height={700} style={{ objectPosition: photoFocus(service.image) }} />
                  </div>
                  <div className="svc-row__body">
                    <h2 className="svc-row__title">{service.name}</h2>
                    <p className="svc-row__price">{priceLabel(service)}</p>
                    <p className="svc-row__desc">{service.description}</p>
                    {items.length ? (
                      <ul className="svc-row__list">
                        {items.map((item) => (
                          <li key={item}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <Link href={`/services/${service.slug}`} className="btn btn--dark">See {service.name} <span className="btn__arrow">&rarr;</span></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section work-grid">
        <div className="container container--wide">
          <div className="section-head section-head--center" data-reveal>
            <h2>See It Yourself.</h2>
            <p className="section-head__lead">Tap any clip to play or pause. Every video is a real vehicle we have detailed.</p>
          </div>
          <div className="work-grid__items">
            {workClips.map((clip) => (
              <figure className="wgrid-card" data-reveal data-video-toggle key={clip.src}>
                <video className="wgrid-card__video" src={clip.src} poster={clip.poster} muted loop playsInline preload="metadata" data-inview-play />
                <figcaption className="wgrid-card__cap">
                  <span>{clip.label}</span>
                  <span className="wgrid-card__play" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section book-online" id="quote">
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <h2>Tell Us About The Vehicle.</h2>
            <p className="section-head__lead">No calendar and no payment on this site. Call, text, or send the form and AJ replies with a quote.</p>
          </div>
          <p className="book-online__fallback" data-reveal>
            <Link href="/contact" className="btn btn--accent btn--large">Get a Free Quote <span className="btn__arrow">&rarr;</span></Link>
          </p>
        </div>
      </section>
    </main>
  );
}
