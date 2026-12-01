import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="footer" className="bg-surface-container-lowest border-t border-outline-variant py-section">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          {/* Brand Column */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col">
              <span className="font-display text-headline-sm text-primary tracking-widest uppercase">
                Equinox Vessels
              </span>
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Bespoke Hospitality Packaging
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Supplying luxury hotels, resorts, and private spas with architectural toiletry vessels at wholesale scale.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-lg uppercase text-primary">Quick Links</h3>
            <ul className="flex flex-col gap-gutter-sm">
              <li>
                <Link
                  to="/shop"
                  className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors"
                >
                  Shop All Bottles
                </Link>
              </li>
              <li>
                <Link
                  to="/#shop-by-size"
                  className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors"
                >
                  Shop by Size
                </Link>
              </li>
              <li>
                <Link
                  to="/#custom-branding"
                  className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors"
                >
                  Custom Branding
                </Link>
              </li>
              <li>
                <Link
                  to="/#why-us"
                  className="font-body text-body-md text-on-surface-variant hover:text-primary transition-colors"
                >
                  Sustainability &amp; Materials
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-lg uppercase text-primary">Concierge Desk</h3>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-on-surface-variant">
              <li>concierge@equinoxvessels.com</li>
              <li className="tabular-nums">+1 (212) 555-0194</li>
              <li>450 Mercer St, New York · Via Brera 28, Milan</li>
            </ul>
          </div>

          {/* Social & Trade */}
          <div className="flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-lg uppercase text-primary">Connect</h3>
            <div className="flex items-center gap-gutter-md">
              <a
                href="#footer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-sm border border-outline-variant hover:border-primary flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="#footer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-sm border border-outline-variant hover:border-primary flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="2" />
                  <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
                </svg>
              </a>
              <a
                href="#footer"
                aria-label="Pinterest"
                className="w-10 h-10 rounded-sm border border-outline-variant hover:border-primary flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M10 15c1.5 1 4.5.5 4.5-3.5a3.5 3.5 0 0 0-7 0c0 1.2.6 2 1.2 2.4M10.5 14l-1 6" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-body-md text-outline">© 2026 Equinox Vessels. All rights reserved.</p>
          <p className="font-label text-label-sm uppercase text-outline">Minimum Wholesale Order: 500 Units</p>
        </div>
      </div>
    </footer>
  );
}
