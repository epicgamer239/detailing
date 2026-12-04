import Link from "next/link";
import { business } from "@/data/site";

export function CtaBand({
  title = "Ready to Transform Your Vehicle?",
  text = "Whether you're looking for a simple refresh or a complete vehicle transformation, AJ Car Detailing is ready to help. Contact us today to receive a personalized quote.",
  button = "Get Your Free Quote",
  href = "/contact",
}: {
  title?: string;
  text?: string;
  button?: string;
  href?: string;
}) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <h2 className="cta-band__title">{title}</h2>
        <p className="cta-band__sub">{text}</p>
        <div className="cta-band__buttons">
          <Link href={href} className="btn btn--accent btn--large">{button}</Link>
          <a href={`tel:${business.phoneTel}`} className="btn btn--ghost btn--large">Call {business.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
