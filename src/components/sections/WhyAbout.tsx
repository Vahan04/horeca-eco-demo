"use client";

import { Boxes, Building2, Handshake, MessageCircle, Palette, Truck } from "lucide-react";
import PackagingArt from "@/components/art/PackagingArt";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/providers";

const whyIcons = [Boxes, Palette, Building2, Handshake, MessageCircle, Truck];

export function Why() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">{t.why.eyebrow}</span>
          <h2 className="h2 mt-4">{t.why.title}</h2>
        </Reveal>
        <ul className="grid gap-px overflow-hidden rounded-[28px] bg-ink/[.08] sm:grid-cols-2">
          {t.why.items.map((it, i) => {
            const Icon = whyIcons[i];
            return (
              <li key={it.t} className="bg-paper">
                <Reveal delay={i * 60} className="h-full p-7 md:p-8">
                  <span className="text-[13px] font-semibold text-ink-mute">{String(i + 1).padStart(2, "0")}</span>
                  <Icon className="mt-5 h-8 w-8 text-forest" strokeWidth={1.5} />
                  <h3 className="mt-4 text-[19px] font-bold">{it.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{it.d}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="section bg-white">
      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-[1.1] overflow-hidden rounded-[32px] bg-kraft-100 paper-grain">
            <div className="absolute -right-[10%] -top-[16%] h-[70%] w-[70%] rounded-full bg-forest/10" />
            <PackagingArt kind="pastry" className="absolute left-[4%] top-[8%] w-[56%]" />
            <PackagingArt kind="sushi" className="absolute right-[2%] top-[10%] w-[50%]" />
            <PackagingArt kind="wok" className="absolute bottom-[4%] left-[8%] w-[36%]" />
            <PackagingArt kind="bagFlat" className="absolute bottom-[0%] right-[4%] w-[40%]" />
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 className="h2 mt-4">{t.about.title}</h2>
          <p className="lead mt-6">{t.about.p1}</p>
          <p className="lead mt-4">{t.about.p2}</p>
          <p className="mt-8 text-sm font-bold">{t.about.for}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {t.about.clients.map((c) => (
              <li key={c} className="rounded-full bg-forest-50 px-3.5 py-1.5 text-sm font-medium text-forest">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
