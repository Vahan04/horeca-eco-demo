"use client";

import { Check, Info, Sparkles } from "lucide-react";
import { categories } from "@/data/products";
import { useDialogs, useLang } from "@/lib/providers";
import { whatsappLink } from "@/config/site";
import Modal from "@/components/ui/Modal";
import ProductVisual from "@/components/ui/ProductVisual";
import InquiryForm from "@/components/ui/InquiryForm";
import { WhatsAppIcon } from "@/components/ui/Brand";

export function ProductDialog() {
  const { t, tx } = useLang();
  const { detail: p, closeDetail, openQuote } = useDialogs();
  if (!p) return null;
  const name = tx(p.name);

  return (
    <Modal open={!!p} onClose={closeDetail} label={name} closeLabel={t.nav.close} wide>
      <div className="grid md:grid-cols-[1fr_1.05fr]">
        <div className="relative aspect-[4/3] bg-kraft-100 paper-grain md:aspect-auto md:min-h-[520px]">
          <div className="absolute inset-[10%]">
            <ProductVisual product={p} alt={name} priority />
          </div>
        </div>
        <div className="flex flex-col p-6 sm:p-9">
          <p className="text-sm font-semibold text-forest-600">{tx(categories.find((c) => c.id === p.category)!.name)}</p>
          <h2 className="mt-2 pr-10 font-display text-[28px] font-extrabold leading-tight tracking-tight">{name}</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{tx(p.description)}</p>

          <h3 className="mt-6 text-sm font-bold">{t.catalog.features}</h3>
          <ul className="mt-2 space-y-2">
            {p.features.map((f) => (
              <li key={f.en} className="flex items-center gap-2.5 text-[15px]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-forest-50 text-forest">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {tx(f)}
              </li>
            ))}
            {p.brandable && (
              <li className="flex items-center gap-2.5 text-[15px]">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf/15 text-leaf-600">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                {t.catalog.brandable}
              </li>
            )}
          </ul>

          <div className="mt-6 flex gap-3 rounded-2xl bg-kraft-100 p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-kraft-800" />
            <div>
              <p className="text-sm font-bold">{t.catalog.specs}</p>
              <p className="mt-0.5 text-sm text-ink-soft">{t.catalog.specsNote}</p>
            </div>
          </div>

          <div className="mt-auto grid gap-3 pt-8 sm:grid-cols-2">
            <button type="button" className="btn-primary" onClick={() => openQuote(p.id)}>
              {t.catalog.requestPrice}
            </button>
            <a className="btn-wa" href={whatsappLink(t.wa.product(name))} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function QuoteDialog() {
  const { t } = useLang();
  const { quoteOpen, quoteProduct, closeQuote } = useDialogs();
  return (
    <Modal open={quoteOpen} onClose={closeQuote} label={t.form.quoteTitle} closeLabel={t.nav.close}>
      <div className="p-6 sm:p-9">
        <h2 className="pr-12 font-display text-[26px] font-extrabold tracking-tight">{t.form.quoteTitle}</h2>
        <p className="mb-6 mt-1.5 text-ink-soft">{t.form.sub}</p>
        <InquiryForm defaultProduct={quoteProduct} onDone={closeQuote} />
      </div>
    </Modal>
  );
}
