"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe, Menu, Phone, X } from "lucide-react";
import { useDialogs, useLang } from "@/lib/providers";
import { locales } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/config/site";
import { Logo, WhatsAppIcon } from "@/components/ui/Brand";

export default function Navbar() {
  const { t, locale, setLocale } = useLang();
  const { openQuote } = useDialogs();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#products", label: t.nav.products },
    { href: "#branding", label: t.nav.branding },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLangOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const current = locales.find((l) => l.id === locale)!;

  return (
    <>
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-paper/90 backdrop-blur-xl shadow-[0_1px_0_rgba(24,32,26,.08)]" : "bg-paper"}`}>
      <nav className="container flex h-[72px] items-center gap-6" aria-label="Main">
        <a href="#home" aria-label="HoReCa Eco" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="ml-6 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3.5 py-2 text-[15px] font-medium text-ink-soft transition hover:bg-forest-50 hover:text-forest">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden sm:block" ref={langRef}>
            <button
              type="button"
              className="flex h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-ink-soft hover:bg-forest-50 hover:text-forest"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.nav.language}
              onClick={() => setLangOpen((o) => !o)}
            >
              <Globe className="h-4 w-4" />
              {current.short}
              <ChevronDown className={`h-4 w-4 transition ${langOpen ? "rotate-180" : ""}`} />
            </button>
            {langOpen && (
              <ul role="listbox" aria-label={t.nav.language} className="absolute right-0 top-[52px] w-44 overflow-hidden rounded-2xl border border-ink/10 bg-white p-1.5 shadow-lift animate-pop">
                {locales.map((l) => (
                  <li key={l.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={l.id === locale}
                      onClick={() => {
                        setLocale(l.id);
                        setLangOpen(false);
                      }}
                      className="flex h-11 w-full items-center justify-between rounded-xl px-3 text-left text-[15px] hover:bg-forest-50"
                    >
                      {l.label}
                      {l.id === locale && <Check className="h-4 w-4 text-forest" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button type="button" className="btn-primary hidden h-11 px-5 md:inline-flex" onClick={() => openQuote()}>
            {t.nav.quote}
          </button>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-forest-50 lg:hidden"
            aria-label={open ? t.nav.close : t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

    </header>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-paper lg:hidden animate-[fadeUp_.3s_ease_both]">
          <div className="container flex min-h-full flex-col py-6">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="flex h-14 items-center border-b border-ink/10 text-[22px] font-bold tracking-tight text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6" role="group" aria-label={t.nav.language}>
              <p className="mb-2 text-sm font-semibold text-ink-mute">{t.nav.language}</p>
              <div className="grid grid-cols-3 gap-2">
                {locales.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={l.id === locale}
                    onClick={() => setLocale(l.id)}
                    className={`h-12 rounded-xl border text-[15px] font-semibold transition ${l.id === locale ? "border-forest bg-forest text-white" : "border-ink/15 bg-white text-ink"}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto grid gap-3 pt-8">
              <button type="button" className="btn-primary w-full" onClick={() => { setOpen(false); openQuote(); }}>
                {t.nav.quote}
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a href={`tel:${site.phones[0].tel}`} className="btn-ghost w-full">
                  <Phone className="h-4 w-4" /> {site.phones[0].display.slice(5)}
                </a>
                <a href={whatsappLink(t.contact.waContact)} target="_blank" rel="noopener noreferrer" className="btn-wa w-full">
                  <WhatsAppIcon /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
