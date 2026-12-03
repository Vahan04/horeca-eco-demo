"use client";

import { ArrowRight } from "lucide-react";
import PackagingArt from "@/components/art/PackagingArt";
import { useDialogs, useLang } from "@/lib/providers";

export default function Hero() {
  const { t } = useLang();
  const { openQuote } = useDialogs();

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-8 md:pb-24 md:pt-14">
      <div className="container grid items-center gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
        <div className="animate-fadeUp">
          <span className="eyebrow">{t.hero.eyebrow}</span>
          <h1 className="mt-5 font-display text-[40px] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[52px] xl:text-[64px]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-[52ch] text-[18px] leading-relaxed text-ink-soft">{t.hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#products" className="btn-primary h-14 px-7 text-base">
              {t.hero.primary} <ArrowRight className="h-4 w-4" />
            </a>
            <button type="button" className="btn-ghost h-14 px-7 text-base" onClick={() => openQuote()}>
              {t.hero.secondary}
            </button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2">
            {t.hero.chips.map((c) => (
              <li key={c} className="rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-sm font-medium text-ink-soft">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-fadeUp [animation-delay:.12s]">
          <div className="relative aspect-[1.08] overflow-hidden rounded-[32px] bg-forest shadow-lift md:rounded-[40px]">
            <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_65%_35%,rgba(125,184,58,.32),transparent_70%)]" />
            <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#14351f] to-transparent" />
            <div className="absolute inset-x-[6%] bottom-[11%] h-[3px] rounded-full bg-white/10" />

            <PackagingArt kind="brandBag" brand="ECO" color="#1E4A2B" className="absolute left-[38%] top-[4%] w-[52%] drop-shadow-2xl" title="Kraft bag" />
            <PackagingArt kind="pizza" className="absolute right-[-6%] bottom-[10%] w-[50%]" />
            <div className="absolute left-[6%] top-[14%] w-[40%] motion-safe:animate-floaty">
              <PackagingArt kind="cup" className="w-full" title="Paper cup" />
            </div>
            <div className="absolute bottom-[4%] left-[2%] w-[52%] motion-safe:animate-floaty [animation-delay:-3.5s]">
              <PackagingArt kind="bowl" className="w-full" title="Food bowl" />
            </div>
            <PackagingArt kind="lunchbox" className="absolute bottom-[2%] left-[40%] w-[38%]" title="Takeaway box" />
          </div>
          <div className="absolute -bottom-5 -left-3 hidden rounded-2xl bg-white px-5 py-4 shadow-lift sm:block">
            <p className="text-[13px] text-ink-mute">HoReCa Eco</p>
            <p className="font-display text-lg font-extrabold text-forest">{t.trust.items[1].t}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
