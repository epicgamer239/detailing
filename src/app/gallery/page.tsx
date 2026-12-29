import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { gallery, galleryFilters, photoFocus } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Detailing Gallery | AJ Car Detailing",
  description: "Photos and video of vehicles detailed by AJ Car Detailing in Ashburn, Loudoun County, and Fairfax County.",
  path: "/gallery",
  image: "/images/work/paint-correction.jpg",
});

export default function GalleryPage() {
  return (
    <main id="main">
      <PageHero
        title="The work,"
        accent="up close."
        lead="Open a photo for a larger view. These are vehicles AJ has actually detailed."
        image="/images/work/hero-main.jpg"
        imageAlt=""
      />
      <section className="section work">
        <div className="container container--wide">
          <div className="filters" role="toolbar" aria-label="Filter projects">
            {galleryFilters.map((filter, index) => (
              <button
                type="button"
                className={`filter${index === 0 ? " is-active" : ""}`}
                data-filter={filter.id}
                aria-pressed={index === 0}
                key={filter.id}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="work__grid">
            {gallery.map((item) => (
              item.before && item.after ? (
                <article className="work-card" data-categories={item.categories.join(",")} key={item.id}>
                  <div className="ba" data-ba>
                    <img src={item.after} alt="" />
                    <div className="ba__clip" data-ba-clip>
                      <img src={item.before} alt="" />
                    </div>
                    <span className="ba__label ba__label--before">Before</span>
                    <span className="ba__label ba__label--after">After</span>
                    <input data-ba-range type="range" min={0} max={100} defaultValue={50} aria-label={`Compare before and after for ${item.vehicle}`} />
                  </div>
                  <div className="gallery-card__meta">
                    <p className="gallery-card__title">{item.vehicle}</p>
                    <p>{item.service}. {item.description}</p>
                  </div>
                </article>
              ) : (
                <button
                  type="button"
                  className="work-card"
                  data-lightbox
                  data-categories={item.categories.join(",")}
                  data-image={item.image}
                  data-video={item.video}
                  data-alt={item.alt}
                  data-caption={`${item.vehicle}. ${item.service}. ${item.description}`}
                  key={item.id}
                >
                  {item.video ? (
                    <video src={item.video} poster={item.image} muted loop playsInline preload="metadata" data-inview-play aria-label={item.alt} />
                  ) : (
                    <img src={item.image} alt={item.alt} width={900} height={1600} loading="lazy" style={{ objectPosition: photoFocus(item.image) }} />
                  )}
                  <span className="work-card__caption">
                    <span className="work-card__label">{item.vehicle}</span>
                    <span className="work-card__label">{item.service}</span>
                  </span>
                </button>
              )
            ))}
          </div>
          <p data-gallery-empty hidden style={{ marginTop: 18 }}>Matched before-and-after photos will appear in this filter as soon as a project is shot as a pair. The other filters show current work.</p>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
