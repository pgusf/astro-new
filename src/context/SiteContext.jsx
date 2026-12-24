import { createContext, useContext, useEffect, useRef, useState } from 'react';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [lang, setLang] = useState('EN');
  const [quoteItems, setQuoteItems] = useState([]);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeQuoteContext, setActiveQuoteContext] = useState('');
  const [headerHidden, setHeaderHidden] = useState(false);
  const isHiddenRef = useRef(false);
  const anchorYRef = useRef(0);
  const lastDirRef = useRef(0);
  const lockUntilRef = useRef(0);

  useEffect(() => {
    anchorYRef.current = window.scrollY;
    let prevY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const now = performance.now();
      const y = Math.max(0, window.scrollY);
      const stepDelta = y - prevY;
      prevY = y;

      if (y <= 140) {
        if (isHiddenRef.current) {
          isHiddenRef.current = false;
          setHeaderHidden(false);
        }
        anchorYRef.current = y;
        lastDirRef.current = 0;
        return;
      }

      if (now < lockUntilRef.current) {
        anchorYRef.current = y;
        return;
      }

      const dir = stepDelta > 0.5 ? 1 : stepDelta < -0.5 ? -1 : lastDirRef.current;
      if (dir !== lastDirRef.current) {
        anchorYRef.current = y;
        lastDirRef.current = dir;
      }

      const travelled = y - anchorYRef.current;

      if (!isHiddenRef.current && y > 240 && travelled >= 48) {
        isHiddenRef.current = true;
        lockUntilRef.current = now + 380;
        anchorYRef.current = y;
        setHeaderHidden(true);
      } else if (isHiddenRef.current && travelled <= -28) {
        isHiddenRef.current = false;
        lockUntilRef.current = now + 380;
        anchorYRef.current = y;
        setHeaderHidden(false);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const addToQuote = (item) => {
    setQuoteItems((prev) => {
      if (prev.some((existing) => existing.sku === item.sku)) return prev;
      return [...prev, item];
    });
    setActiveQuoteContext(item.name || item.sku);
    setQuoteModalOpen(true);
  };

  const removeFromQuote = (sku) => {
    setQuoteItems((prev) => prev.filter((item) => item.sku !== sku));
  };

  const openQuoteModal = (contextLabel = '') => {
    setActiveQuoteContext(contextLabel);
    setQuoteModalOpen(true);
  };

  const closeQuoteModal = () => setQuoteModalOpen(false);

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang,
        quoteItems,
        addToQuote,
        removeFromQuote,
        quoteModalOpen,
        openQuoteModal,
        closeQuoteModal,
        activeQuoteContext,
        headerHidden,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
