"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionaries, type Dict } from "@/i18n/dictionaries";
import { products, type L10n, type Locale, type Product } from "@/data/products";

/* ---------- Language ---------- */

type LangCtx = { locale: Locale; t: Dict; setLocale: (l: Locale) => void; tx: (v: L10n) => string };
const LanguageContext = createContext<LangCtx | null>(null);

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <Providers>");
  return ctx;
}

/* ---------- Quote / product dialogs ---------- */

type DialogCtx = {
  quoteOpen: boolean;
  quoteProduct: string;
  openQuote: (productId?: string) => void;
  closeQuote: () => void;
  detail: Product | null;
  openDetail: (id: string) => void;
  closeDetail: () => void;
};
const DialogContext = createContext<DialogCtx | null>(null);

export function useDialogs() {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("useDialogs must be used inside <Providers>");
  return ctx;
}

const STORAGE_KEY = "horeca-eco-locale";

export function Providers({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("hy");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved && saved in dictionaries) setLocaleState(saved);
    } catch {
      /* storage unavailable — keep default */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = dictionaries[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const lang = useMemo<LangCtx>(
    () => ({ locale, t: dictionaries[locale], setLocale, tx: (v: L10n) => v[locale] }),
    [locale, setLocale]
  );

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState("");
  const [detail, setDetail] = useState<Product | null>(null);

  const dialogs = useMemo<DialogCtx>(
    () => ({
      quoteOpen,
      quoteProduct,
      openQuote: (productId = "") => {
        setDetail(null);
        setQuoteProduct(productId);
        setQuoteOpen(true);
      },
      closeQuote: () => setQuoteOpen(false),
      detail,
      openDetail: (id) => setDetail(products.find((p) => p.id === id) ?? null),
      closeDetail: () => setDetail(null),
    }),
    [quoteOpen, quoteProduct, detail]
  );

  return (
    <LanguageContext.Provider value={lang}>
      <DialogContext.Provider value={dialogs}>{children}</DialogContext.Provider>
    </LanguageContext.Provider>
  );
}
