"use client";

import { useId } from "react";

/**
 * Studio-style vector renders of packaging products.
 * They stand in for product photography until real photos are added to
 * /public/products and referenced from src/data/products.ts.
 */
export type ArtKind =
  | "cup" | "cupDark" | "coldCup" | "bag" | "bagFlat" | "lunchbox" | "container" | "burger"
  | "sushi" | "noodle" | "pizza" | "pastry" | "cake" | "bowl" | "wok" | "soup"
  | "brandCup" | "brandBag" | "brandBox" | "cutlery" | "straws" | "ice";

type Props = {
  kind: ArtKind;
  className?: string;
  /** Text printed on branded items. */
  brand?: string;
  /** Main colour of branded items. */
  color?: string;
  /** Text colour on the brand colour. */
  ink?: string;
  title?: string;
};

export default function PackagingArt({ kind, className, brand = "ECO", color = "#1E4A2B", ink = "#fff", title }: Props) {
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${uid}`;
  const u = (n: string) => `url(#${id(n)})`;
  const font = "Manrope, 'Noto Sans Armenian', sans-serif";
  const fs = (base: number) => (brand.length > 9 ? base * 0.62 : brand.length > 6 ? base * 0.8 : base);

  const Logo = ({ x, y, size, fill = "#fff" }: { x: number; y: number; size: number; fill?: string }) => (
    <text x={x} y={y} textAnchor="middle" fontFamily={font} fontWeight={800} fontSize={fs(size)} fill={fill} letterSpacing="-0.5">
      {brand}
    </text>
  );

  const body = (() => {
    switch (kind) {
      case "cup":
      case "cupDark":
      case "brandCup": {
        const dark = kind === "cupDark";
        const sleeve = kind === "brandCup" ? color : dark ? u("kraftV") : "#1E4A2B";
        return (
          <g>
            <ellipse cx="120" cy="214" rx="54" ry="9" fill={u("shadow")} />
            <path d="M76 70h88l-13 136q-31 9-62 0z" fill={dark ? u("forestV") : u("kraft")} />
            <path d="M80 112h80l-5 52H85z" fill={sleeve} />
            {kind === "brandCup" ? <Logo x={120} y={145} size={20} fill={ink} /> : dark ? <Leaf x={108} y={124} s={1} /> : <Logo x={120} y={145} size={20} />}
            <path d="M84 78l11 124" stroke="#fff" strokeOpacity=".2" strokeWidth="6" strokeLinecap="round" />
            <rect x="68" y="56" width="104" height="18" rx="8" fill={dark ? "#1b1f1c" : u("white")} />
            <path d="M78 58q42-26 84 0z" fill={dark ? "#2a302c" : "#ecebe6"} />
            <ellipse cx="138" cy="50" rx="9" ry="3" fill={dark ? "#111" : "#cfcec7"} />
          </g>
        );
      }
      case "coldCup":
        return (
          <g>
            <ellipse cx="120" cy="214" rx="50" ry="9" fill={u("shadow")} />
            <path d="M126 20l-14 70" stroke="#2B6236" strokeWidth="7" strokeLinecap="round" />
            <path d="M80 80h80l-12 126q-28 8-56 0z" fill="#e9f3e4" fillOpacity=".55" stroke="#cfdccb" strokeWidth="2" />
            <path d="M86 118h68l-8 88q-26 7-52 0z" fill={u("matcha")} />
            <path d="M86 118q34 10 68 0" stroke="#fff" strokeOpacity=".5" strokeWidth="2" fill="none" />
            <path d="M90 88l10 112" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
            <path d="M74 80q46-60 92 0z" fill="#fff" fillOpacity=".45" stroke="#d4dfd1" strokeWidth="2" />
            <rect x="72" y="76" width="96" height="10" rx="5" fill="#f2f5f0" stroke="#d4dfd1" />
          </g>
        );
      case "bag":
      case "brandBag": {
        const brandMode = kind === "brandBag";
        return (
          <g>
            <ellipse cx="124" cy="216" rx="72" ry="9" fill={u("shadow")} />
            <path d="M96 78q0-50 30-50t30 50" fill="none" stroke="#8a5d2c" strokeWidth="7" strokeLinecap="round" />
            <path d="M168 80l24 11v116l-24 5z" fill="#a27142" />
            <path d="M58 80h110v132H58z" fill={u("kraftH")} />
            <path d="M58 80h110l-4 10H62z" fill="#000" fillOpacity=".08" />
            {brandMode ? (
              <>
                <rect x="66" y="122" width="94" height="52" rx="6" fill={color} />
                <Logo x={113} y={154} size={18} fill={ink} />
              </>
            ) : (
              <>
                <circle cx="113" cy="146" r="30" fill="#1E4A2B" />
                <Logo x={113} y={153} size={18} />
              </>
            )}
            <path d="M68 88v118" stroke="#fff" strokeOpacity=".18" strokeWidth="6" />
          </g>
        );
      }
      case "bagFlat":
        return (
          <g>
            <ellipse cx="124" cy="216" rx="80" ry="9" fill={u("shadow")} />
            <path d="M88 92V58h22v34M130 92V58h22v34" fill="none" stroke="#e6e3dc" strokeWidth="8" />
            <path d="M176 92l20 9v108l-20 4z" fill="#d9d6cf" />
            <path d="M44 92h132v122H44z" fill={u("white")} />
            <rect x="44" y="160" width="132" height="16" fill="#1E4A2B" />
            <rect x="44" y="180" width="132" height="4" fill="#7DB83A" />
            <Leaf x={98} y={112} s={1.6} />
            <path d="M52 98v108" stroke="#fff" strokeOpacity=".7" strokeWidth="5" />
          </g>
        );
      case "lunchbox":
      case "brandBox": {
        const brandMode = kind === "brandBox";
        if (brandMode)
          return (
            <g>
              <ellipse cx="120" cy="208" rx="92" ry="10" fill={u("shadow")} />
              <path d="M30 120l24-40h132l24 40z" fill="#d6ab76" />
              <path d="M30 120h180l-14 76H44z" fill={u("kraft")} />
              <path d="M54 80h132l24 40H30z" fill="#e4c193" />
              <path d="M38 132h164l-6 34H44z" fill={color} />
              <Logo x={120} y={155} size={18} fill={ink} />
              <path d="M44 128l10 62" stroke="#fff" strokeOpacity=".18" strokeWidth="5" />
            </g>
          );
        return (
          <g>
            <ellipse cx="120" cy="208" rx="92" ry="10" fill={u("shadow")} />
            <path d="M50 36h140l16 72H34z" fill="#d7a96f" />
            <path d="M58 44h124l12 58H46z" fill="#f4f1ea" />
            <path d="M34 108h172l-14 88H48z" fill={u("kraft")} />
            <path d="M46 104h148l-6 28H52z" fill="#f4f1ea" />
            <path d="M74 112q34-24 74-4l-6 16q-32-12-64 2z" fill="#5b2f1c" />
            <path d="M90 110q24-14 50 0" stroke="#c9733a" strokeWidth="4" fill="none" />
            <circle cx="160" cy="114" r="10" fill="#3f8a32" /><circle cx="172" cy="118" r="7" fill="#56a43c" />
            <circle cx="64" cy="118" r="7" fill="#e04b2e" /><circle cx="56" cy="114" r="4" fill="#f08b48" />
            <path d="M42 112l12 78" stroke="#fff" strokeOpacity=".18" strokeWidth="5" />
          </g>
        );
      }
      case "container":
        return (
          <g>
            <ellipse cx="120" cy="206" rx="94" ry="10" fill={u("shadow")} />
            <path d="M28 104h184l-14 92H42z" fill={u("kraft")} />
            <path d="M28 104l20-36h144l20 36z" fill="#e3c08f" />
            <path d="M62 76h116l12 22H50z" fill="#cde3c2" />
            <g>
              <circle cx="78" cy="86" r="8" fill="#56a43c" /><circle cx="96" cy="82" r="7" fill="#7cc04f" /><circle cx="114" cy="88" r="7" fill="#e04b2e" />
              <circle cx="132" cy="82" r="8" fill="#3f8a32" /><circle cx="150" cy="88" r="6" fill="#f5d36b" /><circle cx="166" cy="84" r="7" fill="#56a43c" />
            </g>
            <path d="M62 76h116l12 22H50z" fill="#fff" fillOpacity=".25" stroke="#fff" strokeOpacity=".85" strokeWidth="2" />
            <path d="M70 80l-8 14" stroke="#fff" strokeWidth="3" strokeOpacity=".8" />
            <path d="M38 112l12 78" stroke="#fff" strokeOpacity=".18" strokeWidth="5" />
          </g>
        );
      case "burger":
        return (
          <g>
            <ellipse cx="120" cy="206" rx="84" ry="10" fill={u("shadow")} />
            <path d="M44 128h152l-10 70H54z" fill={u("kraft")} />
            <path d="M44 128q10-62 76-66t76 66z" fill="#d9ad78" />
            <path d="M58 122q12-46 62-48t62 48" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="5" />
            <rect x="44" y="124" width="152" height="8" fill="#a97b4b" />
            <circle cx="120" cy="164" r="20" fill="#1E4A2B" />
            <Leaf x={110} y={154} s={0.9} />
          </g>
        );
      case "sushi":
        return (
          <g>
            <ellipse cx="120" cy="204" rx="100" ry="10" fill={u("shadow")} />
            <path d="M20 142h200l-12 52H32z" fill={u("kraft")} />
            <path d="M20 142l18-34h164l18 34z" fill="#f4efe6" />
            {[60, 96, 132, 168].map((x, i) => (
              <g key={x}>
                <ellipse cx={x} cy="124" rx="17" ry="11" fill="#1b2a22" />
                <ellipse cx={x} cy="122" rx="13.5" ry="8.5" fill="#fbfaf5" />
                <ellipse cx={x} cy="122" rx="6" ry="4" fill={["#f28c6b", "#7cc04f", "#f5b34a", "#f28c6b"][i]} />
              </g>
            ))}
            <path d="M20 142l18-34h164l18 34z" fill="#fff" fillOpacity=".18" stroke="#fff" strokeOpacity=".9" strokeWidth="2" />
            <path d="M48 112l-10 24" stroke="#fff" strokeWidth="3" strokeOpacity=".9" />
            <path d="M30 150l10 40" stroke="#fff" strokeOpacity=".18" strokeWidth="5" />
          </g>
        );
      case "noodle":
        return (
          <g>
            <ellipse cx="120" cy="212" rx="62" ry="9" fill={u("shadow")} />
            <path d="M86 92q34-70 68 0" fill="none" stroke="#9aa19b" strokeWidth="3" />
            <path d="M70 92h100l-14 114H84z" fill={u("kraft")} />
            <path d="M70 92l16-30h68l16 30z" fill="#e3c08f" />
            <path d="M86 62l34 30 34-30" fill="none" stroke="#a97b4b" strokeWidth="2.5" />
            <circle cx="120" cy="146" r="22" fill="#1E4A2B" />
            <Leaf x={110} y={136} s={0.9} />
            <path d="M80 100l10 96" stroke="#fff" strokeOpacity=".18" strokeWidth="5" />
          </g>
        );
      case "pizza":
        return (
          <g>
            <ellipse cx="120" cy="196" rx="104" ry="11" fill={u("shadow")} />
            <path d="M16 130l52-52h156l-52 52z" fill="#dcb582" />
            <path d="M16 130h156v40H16z" fill={u("kraftH")} />
            <path d="M172 130l52-52v40l-52 52z" fill="#a97b4b" />
            <ellipse cx="120" cy="104" rx="46" ry="16" fill="#1E4A2B" />
            <text x="120" y="110" textAnchor="middle" fontFamily={font} fontWeight={800} fontSize="15" fill="#fff">PIZZA</text>
            {[40, 76, 112, 148].map((x) => <rect key={x} x={x} y="146" width="20" height="4" rx="2" fill="#000" fillOpacity=".15" />)}
          </g>
        );
      case "pastry":
        return (
          <g>
            <ellipse cx="120" cy="190" rx="106" ry="10" fill={u("shadow")} />
            <path d="M14 104h196v76H14z" fill={u("kraftH")} />
            <path d="M14 104l16-16h196l-16 16z" fill="#e2bb88" />
            <path d="M210 104l16-16v76l-16 16z" fill="#a27142" />
            <rect x="30" y="116" width="164" height="52" rx="6" fill="#f6f1e6" />
            {["#f2a5b8", "#f5d36b", "#a9d47a", "#c8a6e0", "#f2a5b8", "#f5d36b", "#a9d47a"].map((c, i) => (
              <rect key={i} x={38 + i * 22.4} y="124" width="18" height="36" rx="9" fill={c} />
            ))}
            <rect x="30" y="116" width="164" height="52" rx="6" fill="#fff" fillOpacity=".2" />
            <path d="M42 120l28 44" stroke="#fff" strokeOpacity=".6" strokeWidth="4" />
          </g>
        );
      case "cake":
        return (
          <g>
            <ellipse cx="120" cy="212" rx="84" ry="10" fill={u("shadow")} />
            <path d="M50 92h112v112H50z" fill={u("white")} />
            <path d="M50 92l28-26h112l-28 26z" fill="#f3f1ec" />
            <path d="M162 92l28-26v112l-28 26z" fill="#dcd9d2" />
            <rect x="64" y="112" width="84" height="60" rx="6" fill="#fdf8f1" />
            <path d="M74 140h64v26H74z" fill="#7a4a2a" />
            <path d="M74 132h64v10H74z" fill="#f4e3c7" />
            <path d="M74 128q8-8 16 0t16 0 16 0 16 0v6H74z" fill="#fff" />
            <circle cx="106" cy="124" r="5" fill="#e04b2e" />
            <rect x="64" y="112" width="84" height="60" rx="6" fill="#fff" fillOpacity=".25" stroke="#e5e1d8" />
            <rect x="50" y="186" width="112" height="8" fill="#1E4A2B" />
          </g>
        );
      case "bowl":
        return (
          <g>
            <ellipse cx="120" cy="204" rx="88" ry="11" fill={u("shadow")} />
            <path d="M36 112h168l-17 82q-67 14-134 0z" fill={u("kraft")} />
            <path d="M44 120l12 70" stroke="#fff" strokeOpacity=".2" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="120" cy="112" rx="84" ry="18" fill="#9b6c38" />
            <ellipse cx="120" cy="112" rx="76" ry="14" fill="#efe3c6" />
            <circle cx="88" cy="108" r="10" fill="#3f8a32" /><circle cx="100" cy="102" r="9" fill="#56a43c" /><circle cx="78" cy="114" r="8" fill="#2f7428" />
            <circle cx="140" cy="106" r="9" fill="#e0763a" /><circle cx="154" cy="112" r="8" fill="#f08b48" /><circle cx="128" cy="114" r="6" fill="#f2c9a4" />
            <circle cx="114" cy="102" r="5" fill="#7cc04f" /><circle cx="168" cy="105" r="6" fill="#56a43c" /><circle cx="64" cy="108" r="5" fill="#a5d36a" />
            <ellipse cx="120" cy="104" rx="88" ry="21" fill="#fff" fillOpacity=".16" stroke="#fff" strokeOpacity=".85" strokeWidth="2" />
            <path d="M58 96q62-17 124 0" stroke="#fff" strokeOpacity=".7" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        );
      case "wok":
        return (
          <g>
            <ellipse cx="120" cy="212" rx="62" ry="9" fill={u("shadow")} />
            <path d="M150 28l-40 80M164 34l-46 76" stroke="#c9a072" strokeWidth="5" strokeLinecap="round" />
            <path d="M72 78h96l-12 128q-36 8-72 0z" fill={u("kraft")} />
            <path d="M78 132h84l-3 30H81z" fill="#1E4A2B" />
            <text x="120" y="152" textAnchor="middle" fontFamily={font} fontWeight={800} fontSize="14" fill="#fff">WOK</text>
            <ellipse cx="120" cy="78" rx="50" ry="11" fill="#f2f0ea" />
            <ellipse cx="120" cy="74" rx="44" ry="8" fill="#fbfaf7" />
            <path d="M80 86l10 112" stroke="#fff" strokeOpacity=".18" strokeWidth="5" />
          </g>
        );
      case "soup":
        return (
          <g>
            <ellipse cx="120" cy="208" rx="76" ry="10" fill={u("shadow")} />
            {[96, 120, 144].map((x) => <path key={x} d={`M${x} 70q-8-12 0-24t0-24`} stroke="#c9c4b8" strokeWidth="3" fill="none" strokeLinecap="round" />)}
            <path d="M54 104h132l-12 94q-54 10-108 0z" fill={u("white")} />
            <path d="M58 140h124l-4 26H62z" fill="#7DB83A" />
            <ellipse cx="120" cy="104" rx="68" ry="14" fill="#e7e4dc" />
            <ellipse cx="120" cy="100" rx="62" ry="10" fill="#f6f4ef" />
            <path d="M64 112l10 82" stroke="#fff" strokeOpacity=".7" strokeWidth="5" />
          </g>
        );
      case "cutlery":
        return (
          <g>
            <ellipse cx="120" cy="206" rx="86" ry="9" fill={u("shadow")} />
            <g transform="rotate(-18 120 120)">
              <path d="M86 40h8v40q0 10-4 12v100q-4 4-8 0V92q-4-2-4-12V40h3v34h2V40h3v34h2z" fill={u("woodV")} />
              <path d="M120 40q12 10 12 48l-6 6v98q-4 4-8 0V40z" fill={u("woodV")} />
              <path d="M156 40q16 0 16 26t-12 28v98q-4 4-8 0V94q-12-2-12-28t16-26z" fill={u("woodV")} />
            </g>
          </g>
        );
      case "straws":
        return (
          <g>
            <ellipse cx="120" cy="210" rx="84" ry="9" fill={u("shadow")} />
            <rect x="130" y="150" width="76" height="52" rx="3" fill="#fbfaf7" />
            <rect x="134" y="144" width="76" height="52" rx="3" fill="#f2f0ea" />
            <rect x="138" y="138" width="76" height="52" rx="3" fill="#fff" stroke="#e4e1d9" />
            <Leaf x={166} y={154} s={1} />
            {[64, 76, 88, 100].map((x, i) => (
              <g key={x} transform={`rotate(${-12 + i * 8} ${x} 200)`}>
                <rect x={x - 4} y="40" width="8" height="160" rx="4" fill={i % 2 ? "#fff" : "#7DB83A"} stroke="#cfd8cb" />
              </g>
            ))}
            <path d="M48 120h76l-8 84H56z" fill={u("kraft")} />
            <path d="M54 128l6 70" stroke="#fff" strokeOpacity=".2" strokeWidth="5" />
          </g>
        );
      case "ice":
        return (
          <g>
            <ellipse cx="120" cy="206" rx="90" ry="10" fill={u("shadow")} />
            {[
              [44, 140, -8], [96, 146, 6], [150, 140, -4], [70, 96, 10], [126, 98, -10], [100, 56, 4],
            ].map(([x, y, r], i) => (
              <g key={i} transform={`rotate(${r} ${x + 24} ${y + 24})`}>
                <rect x={x} y={y} width="52" height="52" rx="12" fill={u("ice")} stroke="#ffffff" strokeOpacity=".9" strokeWidth="2" />
                <path d={`M${x + 10} ${y + 14}q6-6 14-4`} stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
                <rect x={x + 30} y={y + 30} width="12" height="12" rx="4" fill="#fff" fillOpacity=".35" />
              </g>
            ))}
          </g>
        );
    }
  })();

  return (
    <svg viewBox="0 0 240 240" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <linearGradient id={id("kraft")} x1="0" x2="1">
          <stop offset="0" stopColor="#a87843" /><stop offset=".35" stopColor="#d6a971" /><stop offset=".7" stopColor="#c6955c" /><stop offset="1" stopColor="#97693a" />
        </linearGradient>
        <linearGradient id={id("kraftH")} x1="0" x2="1">
          <stop offset="0" stopColor="#b8874f" /><stop offset=".5" stopColor="#dcb07a" /><stop offset="1" stopColor="#a97a44" />
        </linearGradient>
        <linearGradient id={id("kraftV")} x1="0" x2="1">
          <stop offset="0" stopColor="#b88a55" /><stop offset=".5" stopColor="#e0bb88" /><stop offset="1" stopColor="#b08050" />
        </linearGradient>
        <linearGradient id={id("forestV")} x1="0" x2="1">
          <stop offset="0" stopColor="#123020" /><stop offset=".4" stopColor="#2b6236" /><stop offset="1" stopColor="#10291a" />
        </linearGradient>
        <linearGradient id={id("white")} x1="0" x2="1">
          <stop offset="0" stopColor="#dedcd5" /><stop offset=".4" stopColor="#ffffff" /><stop offset="1" stopColor="#d4d2ca" />
        </linearGradient>
        <linearGradient id={id("matcha")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9dc7f" /><stop offset="1" stopColor="#6aa22c" />
        </linearGradient>
        <linearGradient id={id("woodV")} x1="0" x2="1">
          <stop offset="0" stopColor="#c99c66" /><stop offset=".5" stopColor="#e8c896" /><stop offset="1" stopColor="#b8885a" />
        </linearGradient>
        <linearGradient id={id("ice")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4fbff" /><stop offset=".6" stopColor="#cfe9f6" /><stop offset="1" stopColor="#a9d4ea" />
        </linearGradient>
        <radialGradient id={id("shadow")}>
          <stop offset="0" stopColor="#1b2a1f" stopOpacity=".32" /><stop offset="1" stopColor="#1b2a1f" stopOpacity="0" />
        </radialGradient>
      </defs>
      {body}
    </svg>
  );
}

function Leaf({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M2 22Q4 2 24 0Q24 18 2 22z" fill="#7DB83A" />
      <path d="M3 21L20 4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
    </g>
  );
}
