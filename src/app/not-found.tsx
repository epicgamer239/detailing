import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Page not found | AJ Car Detailing",
  description: "That page is not on the AJ Car Detailing site.",
  path: "/404",
});

export default function NotFound() {
  return (
    <main id="main" className="section" style={{ paddingTop: 160 }}>
      <div className="container prose">
        <p className="eyebrow">404</p>
        <h1>That page is not here.</h1>
        <p>The quote form is. Tell us about the vehicle and AJ will follow up.</p>
        <p style={{ marginTop: 18 }}><Link className="btn btn--accent" href="/contact">Get a Free Quote</Link></p>
      </div>
    </main>
  );
}
