"use client";

import { categories } from "@/data/products";
import { useLang } from "@/lib/providers";
import { site } from "@/config/site";
import { InstagramIcon, Logo } from "@/components/ui/Brand";

export default function Footer() {
  const { t, tx, locale } = useLang();
  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#products", label: t.nav.products },
    { href: "#branding", label: t.nav.branding },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];
  return (
    <footer className="bg-forest-900 text-white/70">
      <div className="container grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-[36ch] text-[15px] leading-relaxed">{t.footer.about}</p>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-white hover:text-leaf">
            <InstagramIcon /> @{site.instagram.handle}
          </a>
        </div>
        <nav aria-label={t.footer.nav}>
          <p className="text-sm font-bold text-white">{t.footer.nav}</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-bold text-white">{t.footer.cats}</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {categories.map((c) => (
              <li key={c.id}>
                <a href="#products" className="hover:text-white">{tx(c.name)}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-white">{t.footer.contact}</p>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="whitespace-nowrap hover:text-white">{p.display}</a>
              </li>
            ))}
            <li>{site.city[locale]}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 text-[13px] md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} HoReCa Eco. {t.footer.rights}</p>
          <p className="text-white/45">{t.footer.demo}</p>
        </div>
      </div>
    </footer>
  );
}
