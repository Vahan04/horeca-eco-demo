"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Eye, Search, Sparkles, X } from "lucide-react";
import { categories, products, type CategoryId, type Product } from "@/data/products";
import { useDialogs, useLang } from "@/lib/providers";
import { whatsappLink } from "@/config/site";
import ProductVisual from "@/components/ui/ProductVisual";
import Reveal from "@/components/ui/Reveal";

export default function Catalog() {
  const { t, tx, locale } = useLang();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim().toLocaleLowerCase();
    return products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!needle) return true;
      // search across every language so "cup", "стакан" and "բաժակ" all work
      const hay = [...Object.values(p.name), ...Object.values(p.description), ...Object.values(categories.find((c) => c.id === p.category)!.name)]
        .join(" ")
        .toLocaleLowerCase();
      return hay.includes(needle);
    });
  }, [cat, q]);

  const tabs: { id: CategoryId | "all"; label: string }[] = [{ id: "all", label: t.catalog.all }, ...categories.map((c) => ({ id: c.id, label: tx(c.name) }))];

  return (
    <section id="products" className="section">
      <div className="container">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow">{t.catalog.eyebrow}</span>
            <h2 className="h2 mt-4 max-w-[18ch]">{t.catalog.title}</h2>
          </div>
          <p className="lead lg:max-w-[42ch]">{t.catalog.text}</p>
        </Reveal>

        <div className="md:sticky top-[72px] z-20 -mx-5 mt-10 bg-paper/95 px-5 pb-4 pt-3 backdrop-blur md:-mx-8 md:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative md:w-80 md:shrink-0">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.catalog.search}
                aria-label={t.catalog.search}
                className="field rounded-full pl-11 pr-11 [&::-webkit-search-cancel-button]:hidden"
              />
              {q && (
                <button type="button" onClick={() => setQ("")} aria-label={t.catalog.clear} className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-ink-mute hover:bg-forest-50">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist" aria-label={t.nav.products}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={cat === tab.id}
                  onClick={() => setCat(tab.id)}
                  className={`h-11 shrink-0 rounded-full px-4 text-[14px] font-semibold transition ${
                    cat === tab.id ? "bg-forest text-white shadow-card" : "border border-ink/10 bg-white text-ink-soft hover:border-forest/40 hover:text-forest"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-sm text-ink-mute" aria-live="polite">
            {t.catalog.count(list.length)}
          </p>
        </div>

        {list.length ? (
          <ul key={`${cat}-${locale}`} className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => (
              <li key={p.id} className="animate-fadeUp" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                <ProductCard p={p} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-[28px] border border-dashed border-ink/15 bg-white px-6 py-14 text-center">
            <p className="text-lg font-semibold">{t.catalog.empty}</p>
            <p className="mt-1 text-ink-soft">{t.catalog.emptyCta}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn-ghost" onClick={() => { setQ(""); setCat("all"); }}>
                {t.catalog.clear}
              </button>
              <a className="btn-wa" href={whatsappLink(`${t.contact.waContact} ${q}`)} target="_blank" rel="noopener noreferrer">
                {t.catalog.whatsapp}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({ p }: { p: Product }) {
  const { t, tx } = useLang();
  const { openDetail, openQuote } = useDialogs();
  const name = tx(p.name);
  const catName = tx(categories.find((c) => c.id === p.category)!.name);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-ink/[.07] bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <button type="button" onClick={() => openDetail(p.id)} className="relative block aspect-[4/3.4] overflow-hidden bg-kraft-100 paper-grain text-left" aria-label={`${t.catalog.details}: ${name}`}>
        <span className="absolute inset-[8%] transition duration-500 ease-out group-hover:scale-[1.06]">
          <ProductVisual product={p} alt={name} />
        </span>
        {p.brandable && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[12px] font-semibold text-forest backdrop-blur sm:left-3 sm:top-3 sm:px-2.5" title={t.catalog.brandable}>
            <Sparkles className="h-3.5 w-3.5" /> <span className="hidden sm:inline">{t.catalog.brandable}</span>
          </span>
        )}
        <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-forest opacity-0 shadow-card transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </button>
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <p className="hidden text-[13px] font-medium text-ink-mute sm:block">{catName}</p>
        <h3 className="text-[15px] font-bold leading-snug sm:mt-1 sm:text-[18px]">
          <button type="button" onClick={() => openDetail(p.id)} className="text-left hover:text-forest">
            {name}
          </button>
        </h3>
        <p className="mt-2 hidden text-[15px] leading-relaxed text-ink-soft sm:block"><span className="line-clamp-2">{tx(p.description)}</span></p>
        <div className="mt-auto flex items-center gap-2 pt-4 sm:pt-5">
          <button type="button" className="btn-primary h-11 flex-1 px-3 text-[13px] sm:px-4 sm:text-[14px]" onClick={() => openQuote(p.id)}>
            {t.catalog.requestPrice}
          </button>
          <button type="button" className="btn-ghost hidden h-11 w-11 shrink-0 px-0 sm:inline-flex" onClick={() => openDetail(p.id)} aria-label={`${t.catalog.details}: ${name}`} title={t.catalog.details}>
            <Eye className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </article>
  );
}
