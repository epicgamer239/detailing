import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { pageServices, priceLabel, towns } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ town: string }> };

export function generateStaticParams() {
  return towns.map((town) => ({ town: town.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { town: slug } = await params;
  const town = towns.find((item) => item.slug === slug);
  if (!town) return {};
  const title = town.slug === "ashburn"
    ? "Car Detailing Ashburn VA | AJ Car Detailing"
    : `Mobile Car Detailing in ${town.name}, ${town.county}`;
  return pageMeta({
    title,
    description: `${town.detail} Request a free quote from AJ Car Detailing.`,
    path: `/service-area/${town.slug}`,
  });
}

export default async function TownPage({ params }: Props) {
  const { town: slug } = await params;
  const town = towns.find((item) => item.slug === slug);
  if (!town) notFound();
  const others = towns.filter((item) => item.slug !== town.slug).slice(0, 4);

  return (
    <main id="main">
      <PageHero
        eyebrow={town.county}
        title={`Detailing in ${town.name}.`}
        lead={town.detail}
        image="/images/work/hero-main.jpg"
        imageAlt=""
      >
        <div className="page-hero__actions">
          <Link href="/contact" className="btn btn--accent btn--large">Get a Free Quote</Link>
          <Link href="/service-area" className="btn btn--ghost btn--large">All Service Areas</Link>
        </div>
      </PageHero>
      <section className="section section--white">
        <div className="container">
          <h2>Services in {town.name}</h2>
          <div className="related" style={{ marginTop: 16 }}>
            {pageServices.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>{service.name} · {priceLabel(service)}</Link>
            ))}
          </div>
          <h2 style={{ marginTop: 36, fontSize: "1.8rem" }}>Nearby</h2>
          <div className="related" style={{ marginTop: 12 }}>
            {others.map((item) => <Link key={item.slug} href={`/service-area/${item.slug}`}>{item.name}</Link>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
