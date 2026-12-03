"use client";

import PackagingArt, { type ArtKind } from "@/components/art/PackagingArt";
import Reveal from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/Brand";
import { useLang } from "@/lib/providers";
import { site } from "@/config/site";

/**
 * Each tile can take a real photo: set `photo: "/gallery/cups.jpg"` (file in /public/gallery)
 * and it replaces the illustrated scene.
 */
type Tile = { arts: { kind: ArtKind; cls: string; brand?: string; color?: string }[]; bg: string; span: string; photo?: string };

const tiles: Tile[] = [
  {
    bg: "bg-forest",
    span: "md:col-span-2 md:row-span-2",
    arts: [
      { kind: "cupDark", cls: "left-[25%] bottom-[22%] w-[50%]" },
      { kind: "brandCup", cls: "left-[-2%] bottom-[4%] w-[48%]", brand: "Pine", color: "#7DB83A" },
      { kind: "brandCup", cls: "right-[-2%] bottom-[4%] w-[48%]", brand: "Pine", color: "#E0782F" },
    ],
  },
  { bg: "bg-kraft-200", span: "", arts: [{ kind: "bag", cls: "inset-x-[18%] bottom-[4%] w-[64%]" }] },
  { bg: "bg-[#E9EFE6]", span: "", arts: [{ kind: "container", cls: "inset-x-[10%] bottom-[10%] w-[80%]" }] },
  { bg: "bg-[#F1E4D3]", span: "", arts: [{ kind: "pizza", cls: "inset-x-[6%] bottom-[12%] w-[88%]" }] },
  { bg: "bg-[#20352A]", span: "", arts: [{ kind: "brandBox", cls: "inset-x-[8%] bottom-[10%] w-[84%]", brand: "Hamov", color: "#B3362B" }] },
  { bg: "bg-[#F6EEF0]", span: "md:col-span-4", arts: [{ kind: "pastry", cls: "left-[6%] bottom-[-14%] w-[44%] md:left-[16%] md:w-[30%] md:bottom-[-30%]" }, { kind: "cake", cls: "right-[6%] bottom-[2%] w-[34%] md:right-[22%] md:w-[18%] md:bottom-[-6%]" }] },
];

export default function Gallery() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">{t.gallery.eyebrow}</span>
            <h2 className="h2 mt-4 max-w-[20ch]">{t.gallery.title}</h2>
          </div>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn-ghost self-start md:self-auto">
            <InstagramIcon /> {t.gallery.more}
          </a>
        </Reveal>

        <ul className="mt-12 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[260px] md:grid-cols-4">
          {tiles.map((tile, i) => (
            <li key={i} className={`${tile.span} ${i === 5 ? "sm:col-span-2" : ""}`}>
              <Reveal delay={i * 60} className={`group relative h-full overflow-hidden rounded-[26px] ${tile.bg}`}>
                {tile.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={tile.photo} alt={t.gallery.items[i]} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 transition duration-700 ease-out group-hover:scale-[1.04]">
                    {tile.arts.map((a, j) => (
                      <PackagingArt key={j} kind={a.kind} brand={a.brand} color={a.color} className={`absolute ${a.cls}`} />
                    ))}
                  </div>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-semibold text-ink backdrop-blur">{t.gallery.items[i]}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
