import Link from "next/link";
import { HoursList } from "@/components/HoursList";
import { business, googleProfileUrl, pageServices } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col footer__brand">
            <Link href="/" className="footer__logo-link">
              <img src="/images/aj-car-detailing-logo.png" alt="AJ Car Detailing" className="footer__logo" width={160} height={56} />
            </Link>
            <p className="footer__tagline">AJ Car Detailing</p>
            <p className="footer__service-area">Ashburn, Virginia. Serving Loudoun County and Fairfax County.</p>
            <Link href="/contact" className="btn btn--accent footer__quote">
              Get a Free Quote
            </Link>
          </div>
          <div className="footer__col">
            <p className="footer__heading">Explore</p>
            <ul className="footer__list">
              <li><Link href="/" className="footer__link">Home</Link></li>
              <li><Link href="/services" className="footer__link">Services</Link></li>
              <li><Link href="/pricing" className="footer__link">Pricing</Link></li>
              <li><Link href="/gallery" className="footer__link">Gallery</Link></li>
              <li><Link href="/reviews" className="footer__link">Reviews</Link></li>
              <li><Link href="/about" className="footer__link">About Us</Link></li>
              <li><Link href="/faq" className="footer__link">FAQ</Link></li>
              <li><Link href="/service-area" className="footer__link">Service Areas</Link></li>
              <li><Link href="/contact" className="footer__link">Contact</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <p className="footer__heading">Services</p>
            <ul className="footer__list">
              {pageServices.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="footer__link">{service.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <p className="footer__heading">Contact</p>
            <ul className="footer__list">
              <li className="footer__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                Ashburn, Virginia
              </li>
              <li className="footer__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                <a href={`tel:${business.phoneTel}`} className="footer__link">{business.phoneDisplay}</a>
              </li>
              <li className="footer__contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                <a href={`mailto:${business.email}`} className="footer__link">{business.email}</a>
              </li>
              <li className="footer__contact-item">
                <a href={business.instagram} className="footer__link" target="_blank" rel="noopener noreferrer">Instagram</a>
              </li>
              <li className="footer__contact-item">
                <a href={googleProfileUrl} className="footer__link" target="_blank" rel="noopener noreferrer">Google Business Profile</a>
              </li>
              <li className="footer__contact-item footer__hours">
                <span className="footer__heading">Hours</span>
                <HoursList className="footer__hours-list" />
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p className="footer__copy">&copy; {year} AJ Car Detailing. All rights reserved.</p>
          <p className="footer__credit">
            <span>Made by <a href="https://github.com/epicgamer239/code4community" target="_blank" rel="noopener">Code4Community</a></span>
          </p>
        </div>
      </div>
    </footer>
  );
}
