import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import {
  IMAGES,
  SHOP_BY_SIZE,
  TESTIMONIALS,
  VESSELS,
  WHY_CHOOSE_US,
} from '../../data/vessels';

export default function HomePage() {
  const featuredVessels = VESSELS.filter((v) => v.featuredOnHome);

  return (
    <main id="top" className="flex-1">
      {/* Full-Width Dramatic Hero */}
      <section className="relative bg-surface-container-lowest border-b border-outline-variant overflow-hidden">
        <div className="relative min-h-[620px] lg:min-h-[720px] flex items-center">
          <img
            src={IMAGES.hero}
            alt="Matte black and brushed gold luxury hotel toiletry bottle illuminated on an obsidian backdrop"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section lg:py-section-lg">
            <div className="max-w-2xl flex flex-col gap-gutter-lg">
              <span className="font-label text-label-lg uppercase text-primary">
                Five-Star Hospitality Packaging
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Luxury Bottles for Luxury Stays
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Architectural amenity vessels engineered in heavyweight glass, matte aluminum, and recycled PET—crafted in bulk for discerning hotels, resorts, and destination spas.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
                >
                  Shop Bottles
                </Link>

                <a
                  href="#custom-branding"
                  className="inline-flex items-center justify-center border border-primary text-primary bg-surface/60 px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase hover:bg-primary-container hover:text-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
                >
                  Customize for Your Hotel
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Size Section */}
      <section id="shop-by-size" className="py-section lg:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg uppercase text-primary">Curated Capacities</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Shop by Size
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Standardized hospitality volumes ready for immediate bulk dispatch or bespoke crest embossing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {SHOP_BY_SIZE.map((item) => (
              <Link
                key={item.size}
                to={`/shop?size=${encodeURIComponent(item.size)}`}
                className="h-full group bg-surface-container-low border border-outline-variant hover:border-primary rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change ease-state-change"
              >
                <header className="flex items-baseline justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary tabular-nums">
                    {item.size}
                  </h3>
                  <span
                    className="material-symbols-outlined text-outline group-hover:text-primary transition-colors duration-state-change"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-title text-title-md text-on-surface">{item.title}</p>
                  <p className="font-body text-body-md text-on-surface-variant text-balance">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Type Section */}
      <section id="shop-by-type" className="py-section lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg uppercase text-primary">Closure Engineering</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Shop by Type
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            {/* Dispenser Bottles */}
            <article className="bg-surface border border-outline-variant hover:border-primary rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 transition-colors duration-state-change">
              <div className="aspect-[3/4] md:aspect-auto bg-surface-container-lowest overflow-hidden">
                <img
                  src={IMAGES.noirObsidian}
                  alt="Matte black hotel dispenser bottle with brushed gold push pump"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <span className="font-label text-label-sm uppercase text-primary">Category 01</span>
                  <h3 className="font-headline text-headline-md text-on-surface">Dispenser Bottles</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Precision-dosed closures built for high-traffic wet rooms and refillable bath programs.
                  </p>
                  <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                    <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                      <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                        check
                      </span>
                      <span>Anodized Gold Push Pump</span>
                    </li>
                    <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                      <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                        check
                      </span>
                      <span>Pull &amp; Flip-Top Dispensing</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/shop?dispenser=push+pump"
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg uppercase text-primary hover:text-secondary transition-colors duration-state-change"
                >
                  <span>Explore Dispensers</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>

            {/* Non-Dispenser Bottles */}
            <article className="bg-surface border border-outline-variant hover:border-primary rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 transition-colors duration-state-change">
              <div className="aspect-[3/4] md:aspect-auto bg-surface-container-lowest overflow-hidden">
                <img
                  src={IMAGES.amalfiAmber}
                  alt="Amber glass hotel bottle with knurled metallic gold screw cap"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <span className="font-label text-label-sm uppercase text-primary">Category 02</span>
                  <h3 className="font-headline text-headline-md text-on-surface">Non-Dispenser Bottles</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Leak-proof, travel-sealed vessels tailored for bespoke guestroom amenity trays.
                  </p>
                  <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                    <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                      <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                        check
                      </span>
                      <span>Knurled Metallic Screw Cap</span>
                    </li>
                    <li className="flex items-center gap-gutter-sm font-body text-body-md text-on-surface">
                      <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
                        check
                      </span>
                      <span>Flush-Fit Flip Cap</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/shop?dispenser=none"
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg uppercase text-primary hover:text-secondary transition-colors duration-state-change"
                >
                  <span>Explore Sealed Vessels</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section id="featured" className="py-section lg:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg uppercase text-primary">Signature Collection</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Featured Hospitality Vessels
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg uppercase text-primary hover:text-secondary transition-colors duration-state-change"
            >
              <span>View Full Catalog</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {featuredVessels.map((vessel) => (
              <ProductCard key={vessel.id} vessel={vessel} summaryVariant="home" />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Branding Banner */}
      <section id="custom-branding" className="relative border-b border-outline-variant overflow-hidden">
        <div className="relative min-h-[460px] flex items-center">
          <img
            src={IMAGES.customBranding}
            alt="Custom-branded matte black and gold hotel toiletry bottles arranged on dark marble"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-surface/80" aria-hidden="true" />

          <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section lg:py-section-lg w-full">
            <div className="max-w-2xl bg-surface-container-lowest/90 border border-outline-variant p-gutter-xl md:p-section rounded-sm flex flex-col gap-gutter-lg">
              <span className="font-label text-label-lg uppercase text-primary">Bespoke Atelier</span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Your Hotel Crest, Cast in Gold
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Every vessel can be tailored to your property’s identity—from custom Pantone matte coatings and UV-screened monograms to hot-foil gold stamping and bespoke collar finishes.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href="#footer"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    design_services
                  </span>
                  <span>Start Customizing</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-section lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-lg uppercase text-primary">Hospitality Standards</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Why Five-Star Properties Choose Equinox
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            {WHY_CHOOSE_US.map((pillar) => (
              <div key={pillar.title} className="border-t border-primary pt-gutter-lg flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                  {pillar.icon}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">{pillar.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials from Hotel Managers */}
      <section id="testimonials" className="py-section lg:py-section-lg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg uppercase text-primary">Client Voices</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Trusted by Hospitality Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.author}
                className="h-full bg-surface-container-low border border-outline-variant rounded-sm p-gutter-xl flex flex-col justify-between gap-gutter-lg"
              >
                <p className="font-body text-body-lg text-on-surface italic text-pretty">{item.quote}</p>
                <footer className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-primary">{item.author}</span>
                  <span className="font-body text-body-md text-on-surface-variant">{item.role}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
