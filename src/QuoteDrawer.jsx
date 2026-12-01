import { Link } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';

export default function QuoteDrawer() {
  const {
    quoteItems,
    estimatedTotal,
    isDrawerOpen,
    setIsDrawerOpen,
    removeFromQuote,
    updateItemQuantity,
    clearQuote,
    showToast,
  } = useQuote();

  if (!isDrawerOpen) return null;

  const handleSubmitQuote = () => {
    setIsDrawerOpen(false);
    showToast('Wholesale quote dossier submitted to concierge');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Bulk Quote Bag">
      <div
        className="fixed inset-0 bg-scrim/80 backdrop-blur-xs"
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-md bg-surface-container-low border-l border-outline-variant flex flex-col h-full">
        <div className="px-gutter-lg py-gutter-lg border-b border-outline-variant flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-label text-label-sm uppercase text-primary">Wholesale Dossier</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Bulk Quote Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close bulk quote bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm text-on-surface hover:text-primary hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          {quoteItems.length === 0 ? (
            <div className="py-section text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-primary text-headline-lg" aria-hidden="true">
                shopping_bag
              </span>
              <p className="font-headline text-headline-sm text-on-surface">Your quote bag is empty</p>
              <p className="font-body text-body-md text-on-surface-variant">
                Select hospitality vessels from our catalog to build a wholesale quotation.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsDrawerOpen(false)}
                className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-sm font-label text-label-lg uppercase hover:bg-secondary transition-colors"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            quoteItems.map((item) => (
              <div
                key={item.key}
                className="bg-surface border border-outline-variant rounded-sm p-gutter-md flex gap-gutter-md"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-20 object-cover rounded-sm border border-outline-variant shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <h3 className="font-headline text-title-md text-on-surface truncate">{item.name}</h3>
                    <button
                      type="button"
                      onClick={() => removeFromQuote(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-outline hover:text-error transition-colors"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                  <p className="font-mono text-label-sm text-primary">
                    {item.size} · {item.cap} · {item.finish}
                  </p>
                  <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
                    <div className="flex items-center gap-gutter-xs">
                      <label htmlFor={`qty-${item.key}`} className="font-label text-label-sm uppercase text-outline">
                        Qty
                      </label>
                      <input
                        id={`qty-${item.key}`}
                        type="number"
                        min={500}
                        step={100}
                        value={item.quantity}
                        onChange={(e) => updateItemQuantity(item.key, e.target.value)}
                        className="w-24 bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-0 text-on-surface font-mono text-mono-md tabular-nums rounded-sm px-gutter-sm py-gutter-xs"
                      />
                    </div>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">
                      ${(item.quantity * item.unitPrice).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {quoteItems.length > 0 && (
          <div className="p-gutter-lg border-t border-outline-variant bg-surface flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg uppercase text-on-surface-variant">Estimated Subtotal</span>
              <span className="font-headline text-headline-sm text-primary tabular-nums">
                ${estimatedTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={clearQuote}
                className="border border-outline-variant hover:border-primary text-on-surface py-gutter-sm px-gutter-md rounded-sm font-label text-label-lg uppercase transition-colors"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleSubmitQuote}
                className="bg-primary text-on-primary hover:bg-secondary py-gutter-sm px-gutter-md rounded-sm font-label text-label-lg uppercase transition-colors"
              >
                Request Quote
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
