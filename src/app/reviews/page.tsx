import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { business, googleProfileUrl, reviewExcerpts } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Google Reviews | AJ Car Detailing Ashburn VA",
  description: "AJ Car Detailing is listed at 5.0 on Google from 10 reviews. Read the full reviews on the Google Business Profile.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <main id="main">
      <PageHero
        title={`${business.googleRating} on Google.`}
        accent={`${business.googleReviewCount} reviews.`}
        lead="These are short lines already published on Google. Names, dates, and the full reviews stay on the Google listing."
        image="/images/work/interior-detail.jpg"
        imageAlt=""
      >
        <div className="page-hero__actions">
          <a href={googleProfileUrl} className="btn btn--accent btn--large" target="_blank" rel="noopener noreferrer">Read on Google</a>
          <Link href="/contact" className="btn btn--ghost btn--large">Get a Free Quote</Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container quote-list">
          {reviewExcerpts.map((review) => (
            <blockquote key={review.theme}>
              <p>{review.quote}</p>
              <footer>From a Google review</footer>
            </blockquote>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
