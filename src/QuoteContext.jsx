import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { VESSELS } from '../data/vessels';

const QuoteContext = createContext(null);

const INITIAL_QUOTE_ITEMS = [
  {
    key: 'noir-obsidian-dispenser|150 ml|Gold Push Pump|Matte Black',
    vesselId: 'noir-obsidian-dispenser',
    name: 'Noir Obsidian Dispenser',
    size: '150 ml',
    cap: 'Gold Push Pump',
    finish: 'Matte Black',
    quantity: 500,
    unitPrice: 1.85,
    image: VESSELS[0].image,
  },
  {
    key: 'amalfi-amber-apothecary|50 ml|Knurled Screw Cap|Amber Glass',
    vesselId: 'amalfi-amber-apothecary',
    name: 'Amalfi Amber Apothecary',
    size: '50 ml',
    cap: 'Knurled Screw Cap',
    finish: 'Amber Glass',
    quantity: 1000,
    unitPrice: 1.18,
    image: VESSELS[4].image,
  },
];

export function QuoteProvider({ children }) {
  const [quoteItems, setQuoteItems] = useState(INITIAL_QUOTE_ITEMS);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setIsToastVisible(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setIsToastVisible(false);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const addToQuote = useCallback(
    (vessel, options = {}) => {
      const size = options.size || vessel.size;
      const cap = options.cap || vessel.defaultCapLabel;
      const finish = options.finish || vessel.defaultFinishLabel;
      const quantity = options.quantity || vessel.moq || 500;
      const unitPrice = options.unitPrice || vessel.price;
      const key = `${vessel.id}|${size}|${cap}|${finish}`;

      setQuoteItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex !== -1) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + quantity, unitPrice }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            vesselId: vessel.id,
            name: vessel.name,
            size,
            cap,
            finish,
            quantity,
            unitPrice,
            image: vessel.image,
          },
        ];
      });

      showToast(`${vessel.name} added to bulk quote`);
    },
    [showToast]
  );

  const removeFromQuote = useCallback((key) => {
    setQuoteItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateItemQuantity = useCallback((key, quantity) => {
    const safeQty = Math.max(500, Number(quantity) || 500);
    setQuoteItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: safeQty } : item))
    );
  }, []);

  const clearQuote = useCallback(() => {
    setQuoteItems([]);
  }, []);

  const quoteCount = quoteItems.length;
  const estimatedTotal = useMemo(
    () => quoteItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
    [quoteItems]
  );

  const value = useMemo(
    () => ({
      quoteItems,
      quoteCount,
      estimatedTotal,
      isDrawerOpen,
      setIsDrawerOpen,
      isSearchOpen,
      setIsSearchOpen,
      toastMessage,
      isToastVisible,
      showToast,
      addToQuote,
      removeFromQuote,
      updateItemQuantity,
      clearQuote,
    }),
    [
      quoteItems,
      quoteCount,
      estimatedTotal,
      isDrawerOpen,
      isSearchOpen,
      toastMessage,
      isToastVisible,
      showToast,
      addToQuote,
      removeFromQuote,
      updateItemQuantity,
      clearQuote,
    ]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return ctx;
}
