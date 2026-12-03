"use client";

import { BadgeCheck, Layers3, Printer, ShieldCheck, SlidersHorizontal, Truck } from "lucide-react";
import { useLang } from "@/lib/providers";
import { site } from "@/config/site";

const icons = [Layers3, Printer, SlidersHorizontal, Truck, ShieldCheck];

export default function Trust() {
  const { t } = useLang();
  return (
    <section aria-label="Advantages" className="border-y border-ink/[.07] bg-white">
      <div className="container py-8 md:py-10">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-3 lg:grid-cols-5">
          {t.trust.items.map((it, i) => {
            const Icon = icons[i];
            return (
              <li key={it.t} className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest-50 text-forest">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span>
                  <span className="block text-[15px] font-bold leading-snug text-ink">{it.t}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-mute">{it.d}</span>
                </span>
              </li>
            );
          })}
        </ul>
        {site.certifications.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-ink/[.07] pt-6 text-sm text-ink-soft">
            <span>{t.trust.cert}</span>
            {site.certifications.map((c) => (
              <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 font-semibold text-forest">
                <BadgeCheck className="h-4 w-4" /> {c}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
