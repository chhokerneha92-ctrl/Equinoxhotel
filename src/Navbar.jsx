import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { quoteCount, setIsDrawerOpen, setIsSearchOpen } = useQuote();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const isHome = location.pathname === '/' && !location.hash;
  const isShop = location.pathname.startsWith('/shop') || location.pathname.startsWith('/product');

  const navLinkClass = (active) =>
    `font-label text-label-lg uppercase transition-colors duration-state-change ${
      active
        ? 'text-primary border-b border-primary pb-gutter-xs'
        : 'text-on-surface hover:text-primary'
    }`;

  const mobileLinkClass = (active) =>
    `font-label text-label-lg uppercase py-gutter-xs ${
      active ? 'text-primary' : 'text-on-surface hover:text-primary'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          <svg
            width="28"
            height="36"
            viewBox="0 0 28 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="text-primary shrink-0"
          >
            <rect x="10" y="2" width="8" height="4" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M11 6V10L7 14V32C7 33.1046 7.89543 34 9 34H19C20.1046 34 21 33.1046 21 32V14L17 10V6"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <line x1="7" y1="20" x2="21" y2="20" stroke="currentColor" strokeWidth="1" />
          </svg>
          <div className="flex flex-col">
            <span className="font-display text-headline-sm text-primary tracking-widest uppercase leading-none">
              Equinox
            </span>
            <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest">
              Vessels
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-xl">
          <Link to="/" className={navLinkClass(isHome)}>
            Home
          </Link>
          <Link to="/shop" className={navLinkClass(isShop)}>
            Shop
          </Link>
          <Link to="/#custom-branding" className={navLinkClass(location.hash === '#custom-branding')}>
            Custom Bottles
          </Link>
          <Link to="/#why-us" className={navLinkClass(location.hash === '#why-us')}>
            About
          </Link>
          <a href="#footer" className={navLinkClass(location.hash === '#footer')}>
            Contact
          </a>
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search catalog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm text-on-surface hover:text-primary hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              search
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label={`Bulk quote bag with ${quoteCount} items`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-sm text-on-surface hover:text-primary hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            <span
              role="status"
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-gutter-xs rounded-full bg-primary text-on-primary font-mono tabular-nums"
            >
              <span className="font-label text-label-sm tabular-nums">{quoteCount}</span>
            </span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm text-on-surface hover:text-primary hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-surface-container-low border-t border-outline-variant px-gutter-lg py-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-md">
            <Link to="/" className={mobileLinkClass(isHome)}>
              Home
            </Link>
            <Link to="/shop" className={mobileLinkClass(isShop)}>
              Shop
            </Link>
            <Link to="/#custom-branding" className={mobileLinkClass(location.hash === '#custom-branding')}>
              Custom Bottles
            </Link>
            <Link to="/#why-us" className={mobileLinkClass(location.hash === '#why-us')}>
              About
            </Link>
            <a
              href="#footer"
              onClick={() => setMobileMenuOpen(false)}
              className={mobileLinkClass(location.hash === '#footer')}
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
