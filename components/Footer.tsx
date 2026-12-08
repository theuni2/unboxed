import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/unboxed";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <Image
              src="/images/unboxed-logo.jpg"
              alt="UNBOXED logo — Question stereotypes. Define yourself."
              width={72}
              height={72}
              className="footer-logo-badge"
            />
            <div>
              <p className="footer-logo">{SITE_CONFIG.brand}</p>
              <p className="footer-tagline">{SITE_CONFIG.tagline}</p>
            </div>
          </div>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Connect</h3>
          <ul>
            <li>
              <span>Instagram:</span>
              <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer">
                {SITE_CONFIG.instagramHandle}
              </a>
            </li>
            <li>
              <span>Email:</span>
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-shell footer-bottom">
        <p>UNBOXED · Youth-led platform founded by Grisha</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
