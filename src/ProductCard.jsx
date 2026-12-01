import { Link } from 'react-router-dom';
import { useQuote } from '../context/QuoteContext';

export default function ProductCard({ vessel, summaryVariant = 'catalog' }) {
  const { addToQuote } = useQuote();
  const summaryText = summaryVariant === 'home' ? vessel.homeSummary : vessel.catalogSummary;

  return (
    <article className="h-full bg-surface-container-low border border-outline-variant hover:border-primary rounded-sm overflow-hidden flex flex-col transition-colors duration-state-change ease-state-change group">
      <Link
        to={`/product/${vessel.slug}`}
        className="bg-surface-container-lowest aspect-[3/4] overflow-hidden block focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <img
          src={vessel.image}
          alt={vessel.alt}
          className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
        />
      </Link>
      <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
        <header className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-md text-primary tabular-nums">{summaryText}</span>
          <Link
            to={`/product/${vessel.slug}`}
            className="font-headline text-headline-sm text-on-surface hover:text-primary transition-colors truncate"
          >
            {vessel.name}
          </Link>
          <p className="font-body text-body-md text-on-surface-variant tabular-nums">
            ${vessel.price.toFixed(2)} / unit · MOQ {vessel.moq.toLocaleString('en-US')}
          </p>
        </header>
        <footer className="pt-gutter-sm border-t border-outline-variant">
          <button
            type="button"
            onClick={() => addToQuote(vessel)}
            className="w-full inline-flex items-center justify-center border border-primary text-primary bg-transparent px-gutter-lg py-gutter-sm rounded-sm font-label text-label-lg uppercase hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
          >
            Add to Quote
          </button>
        </footer>
      </div>
    </article>
  );
}
