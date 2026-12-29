import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Detailing FAQ | Pricing, Service Area, and Quotes",
  description: "Answers about AJ Car Detailing’s service area, mobile detailing, starting prices, stains, pet hair, paint correction, Smart Wash, hours, and how quotes work.",
  path: "/faq",
});

export default function FaqPage() {
  const groups = [...new Set(faqs.map((item) => item.group))];

  return (
    <main id="main">
      <PageHero
        eyebrow="FAQ"
        title="Straight answers"
        accent="before you write."
        lead="Search a question or open a section. If the answer depends on your vehicle, the quote form is the next step."
        image="/images/work/interior-detail.jpg"
        imageAlt=""
      />
      <section className="section faq">
        <div className="container">
          <label className="visually-hidden" htmlFor="faq-search">Search questions</label>
          <input id="faq-search" className="faq-search" type="search" placeholder="Search questions" data-faq-search />
          {groups.map((group) => (
            <div className="faq-group" data-faq-group key={group}>
              <h2>{group}</h2>
              <div className="faq__list">
                {faqs.filter((item) => item.group === group).map((item) => (
                  <details className="faq-item" data-faq key={item.q}>
                    <summary className="faq-item__q">
                      <span>{item.q}</span>
                      <span className="faq-item__icon" aria-hidden="true" />
                    </summary>
                    <p className="faq-item__a">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
