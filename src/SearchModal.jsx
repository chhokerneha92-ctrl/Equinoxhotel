import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';
import { VESSELS } from '../data/vessels';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useQuote();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSearchOpen) {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? VESSELS.filter((v) =>
        [v.name, v.size, v.material, v.color, v.cap, v.shape, v.sku]
          .join(' ')
          .toLowerCase()
          .includes(trimmed)
      )
    : VESSELS.slice(0, 4);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(trimmed ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-gutter-md" role="dialog" aria-modal="true" aria-label="Search catalog">
      <div
        className="fixed inset-0 bg-scrim/80"
        onClick={() => setIsSearchOpen(false)}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl bg-surface-container-low border border-outline-variant rounded-sm overflow-hidden shadow-2xl">
        <form onSubmit={handleSubmit} className="flex items-center border-b border-outline-variant px-gutter-lg py-gutter-md gap-gutter-md">
          <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
            search
          </span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vessels by name, capacity (e.g. 150 ml), material, or SKU..."
            className="flex-1 bg-transparent border-0 focus:ring-0 text-on-surface placeholder:text-outline font-body text-body-lg"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="text-outline hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </form>

        <div className="p-gutter-lg flex flex-col gap-gutter-sm max-h-96 overflow-y-auto">
          <span className="font-label text-label-sm uppercase text-outline">
            {trimmed ? `Matching Vessels (${matches.length})` : 'Popular Hospitality Vessels'}
          </span>
          {matches.length === 0 ? (
            <p className="font-body text-body-md text-on-surface-variant py-gutter-md">
              No vessels match “{query}”. Try searching for glass, PET, 100 ml, or pump.
            </p>
          ) : (
            <div className="divide-y divide-outline-variant">
              {matches.map((vessel) => (
                <Link
                  key={vessel.id}
                  to={`/product/${vessel.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="py-gutter-sm flex items-center justify-between gap-gutter-md hover:bg-surface-container-high px-gutter-sm rounded-sm transition-colors"
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <img
                      src={vessel.image}
                      alt={vessel.name}
                      className="w-10 h-12 object-cover rounded-sm border border-outline-variant shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-headline text-title-md text-on-surface truncate">{vessel.name}</p>
                      <p className="font-mono text-label-sm text-primary">{vessel.catalogSummary}</p>
                    </div>
                  </div>
                  <span className="font-mono text-mono-md text-on-surface-variant shrink-0">
                    ${vessel.price.toFixed(2)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
