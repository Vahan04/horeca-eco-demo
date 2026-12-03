"use client";

import { useState } from "react";
import { ArrowDown, Coffee, Package, ShoppingBag, Wand2 } from "lucide-react";
import PackagingArt from "@/components/art/PackagingArt";
import InquiryForm from "@/components/ui/InquiryForm";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/lib/providers";

/** Fictional brands used only to demonstrate printing. */
const samples = [
  { name: "Pine Coffee", color: "#1E4A2B", ink: "#ffffff" },
  { name: "Tsirani", color: "#E0782F", ink: "#ffffff" },
  { name: "Hamov", color: "#B3362B", ink: "#ffffff" },
];
const palette = [
  { c: "#1E4A2B", ink: "#fff" },
  { c: "#18201A", ink: "#fff" },
  { c: "#E0782F", ink: "#fff" },
  { c: "#B3362B", ink: "#fff" },
  { c: "#2D5DA8", ink: "#fff" },
  { c: "#F2C14E", ink: "#18201A" },
  { c: "#F3B7C6", ink: "#18201A" },
];
const pointIcons = [Coffee, ShoppingBag, Package, Wand2];

export default function Branding() {
  const { t } = useLang();
  const b = t.branding;
  const [name, setName] = useState("");
  const [pick, setPick] = useState<number | null>(null);

  const typed = name.trim();
  const custom = typed || pick !== null;
  const col = pick !== null ? palette[pick] : palette[0];
  const pieces = samples.map((s) => (custom ? { name: typed || s.name, color: col.c, ink: col.ink } : s));

  return (
    <section id="branding" className="relative overflow-hidden bg-forest text-white">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_20%,rgba(125,184,58,.22),transparent_70%)]" />
      <div className="container relative section">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow text-leaf">{b.eyebrow}</span>
            <h2 className="h2 mt-4 text-white">{b.title}</h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-white/75">{b.text}</p>

            <ul className="mt-9 grid gap-5 sm:grid-cols-2">
              {b.points.map((p, i) => {
                const Icon = pointIcons[i];
                return (
                  <li key={p.t} className="flex gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-leaf">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="block font-bold">{p.t}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-white/65">{p.d}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <a href="#custom-form" className="btn-light mt-10 h-14 px-7 text-base">
              {b.cta} <ArrowDown className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative aspect-[1.05] overflow-hidden rounded-[32px] bg-kraft-200 paper-grain shadow-lift">
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-kraft-400/60 to-transparent" />
              <PackagingArt kind="brandBag" brand={pieces[1].name} color={pieces[1].color} ink={pieces[1].ink} className="absolute left-[30%] top-[2%] w-[56%]" title={pieces[1].name} />
              <PackagingArt kind="brandCup" brand={pieces[0].name} color={pieces[0].color} ink={pieces[0].ink} className="absolute bottom-[8%] left-[2%] w-[44%]" title={pieces[0].name} />
              <PackagingArt kind="brandBox" brand={pieces[2].name} color={pieces[2].color} ink={pieces[2].ink} className="absolute bottom-[0%] right-[0%] w-[56%]" title={pieces[2].name} />
              <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold text-ink-soft backdrop-blur">{b.sample}</span>
            </div>

            <div className="mt-6 rounded-[24px] bg-white/[.07] p-5 ring-1 ring-white/10">
              <p className="font-bold">{b.tryTitle}</p>
              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label htmlFor="try-name" className="mb-1.5 block text-sm text-white/70">
                    {b.tryLabel}
                  </label>
                  <input id="try-name" maxLength={14} value={name} onChange={(e) => setName(e.target.value)} placeholder={b.tryPlaceholder} className="field border-white/10" autoComplete="off" />
                </div>
                <div role="group" aria-label={b.colorLabel}>
                  <span className="mb-1.5 block text-sm text-white/70">{b.colorLabel}</span>
                  <div className="flex flex-wrap gap-2">
                    {palette.map((p, i) => (
                      <button
                        key={p.c}
                        type="button"
                        aria-label={`${b.colorLabel} ${i + 1}`}
                        aria-pressed={pick === i}
                        onClick={() => setPick(i)}
                        className={`h-9 w-9 rounded-full ring-2 ring-offset-2 ring-offset-forest transition ${pick === i ? "ring-white" : "ring-transparent hover:ring-white/40"}`}
                        style={{ background: p.c }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 md:mt-24">
          <div id="custom-form" className="scroll-mt-24 rounded-[32px] bg-white p-6 text-ink shadow-lift sm:p-10">
            <div className="mb-8 max-w-2xl">
              <h3 className="font-display text-[26px] font-extrabold tracking-tight md:text-[32px]">{t.form.title}</h3>
              <p className="mt-2 text-ink-soft">{t.form.sub}</p>
            </div>
            <InquiryForm defaultProduct="printed-cup" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
