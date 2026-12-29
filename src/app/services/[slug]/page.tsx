import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { includedGroups, pageServices, photoFocus, priceLabel, serviceBySlug } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return pageServices.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return pageMeta({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service?.hasPage) notFound();
  const groups = includedGroups(service);
  const related = pageServices.filter((item) => item.slug !== service.slug).slice(0, 4);
  const longCta = service.cta.length > 28;

  return (
    <main id="main">
      <PageHero
        eyebrow="Services"
        title={service.name}
        accent={priceLabel(service)}
        lead={service.summary}
        image={service.image}
        imageAlt=""
      >
        <div className="page-hero__actions">
          <Link href={`/contact?services=${service.slug}`} className={`btn btn--accent btn--large${longCta ? " btn--wrap" : ""}`}>{service.cta}</Link>
          <Link href="/pricing#compare" className="btn btn--ghost btn--large">Compare Packages</Link>
        </div>
      </PageHero>
      <section className="section section--white">
        <div className="container split">
          <div className="includes prose">
            <h2>What&apos;s included</h2>
            <p>{service.description}</p>
            {groups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
            <p>{service.price == null
              ? "Paint correction is quoted after the vehicle is inspected. The quote you receive is based on the vehicle in front of us."
              : "Starting prices are for a sedan, coupe, or hatchback. Each larger vehicle-size category adds $20. The quote you receive is based on the vehicle in front of us."}</p>
          </div>
          <div>
            <img className="frame-photo" src={service.image} alt={service.imageAlt} width={1000} height={750} loading="lazy" style={{ objectPosition: photoFocus(service.image) }} />
            <h2 style={{ margin: "28px 0 12px", fontSize: "1.6rem" }}>Other services</h2>
            <div className="related">
              {related.map((item) => <Link key={item.slug} href={`/services/${item.slug}`}>{item.name}</Link>)}
            </div>
          </div>
        </div>
      </section>
      <CtaBand button={service.cta} href={`/contact?services=${service.slug}`} />
    </main>
  );
}
