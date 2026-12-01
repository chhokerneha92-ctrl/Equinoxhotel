import { useQuote } from '../context/QuoteContext';

export default function QuoteToast() {
  const { isToastVisible, toastMessage } = useQuote();

  if (!isToastVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-gutter-lg right-gutter-lg z-50 bg-surface-container-high border border-primary text-on-surface px-gutter-lg py-gutter-md rounded-sm flex items-center gap-gutter-sm shadow-lg"
    >
      <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
        check_circle
      </span>
      <span className="font-body text-body-md">{toastMessage}</span>
    </div>
  );
}
