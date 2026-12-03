"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Brand";
import { useLang } from "@/lib/providers";
import { site, whatsappLink } from "@/config/site";

export default function Contact() {
  const { t, locale } = useLang();
  const c = t.contact;

  return (
    <section id="contact" className="section bg-white">
      <div className="container">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="h2 mt-4">{c.title}</h2>
          <p className="lead mt-4">{c.text}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="grid gap-4">
            <div className="rounded-[24px] border border-ink/[.08] bg-paper p-6">
              <p className="flex items-center gap-2 text-sm font-bold text-ink-mute">
                <Phone className="h-4 w-4" /> {c.phones}
              </p>
              <ul className="mt-3 space-y-1">
                {site.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="font-display text-[24px] font-extrabold tracking-tight text-ink hover:text-forest">
                      {p.display}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={whatsappLink(c.waContact)} target="_blank" rel="noopener noreferrer" className="btn-wa">
                  <WhatsAppIcon /> {c.wa}
                </a>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <InstagramIcon /> @{site.instagram.handle}
                </a>
              </div>
            </div>

            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="group relative block min-h-[260px] overflow-hidden rounded-[24px] bg-[#E7EDE3]" aria-label={c.map}>
              <MapArt />
              <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-full">
                <span className="relative grid h-14 w-14 place-items-center rounded-full bg-forest text-white shadow-lift transition group-hover:scale-110">
                  <MapPin className="h-6 w-6" />
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 p-4 backdrop-blur">
                <span>
                  <span className="block text-sm text-ink-mute">{c.location}</span>
                  <span className="block font-bold">{site.city[locale]}</span>
                </span>
                <span className="text-sm font-semibold text-forest group-hover:underline">{c.map} →</span>
              </div>
            </a>
          </Reveal>

          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const { t } = useLang();
  const c = t.contact;
  const f = t.form;
  const [v, setV] = useState({ name: "", phone: "", msg: "" });
  const [err, setErr] = useState<Partial<Record<keyof typeof v, string>>>({});
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n: typeof err = {};
    if (!v.name.trim()) n.name = f.required;
    const d = v.phone.replace(/\D/g, "");
    if (!v.phone.trim()) n.phone = f.required;
    else if (d.length < 8 || d.length > 15 || /[^\d+\s()-]/.test(v.phone)) n.phone = f.phoneInvalid;
    if (!v.msg.trim()) n.msg = f.required;
    setErr(n);
    const first = Object.keys(n)[0];
    if (first) return document.getElementById(`cf-${first}`)?.focus();
    setDone(true);
  };

  const text = `${c.waContact}\n\n${c.name}: ${v.name.trim()}\n${f.waPhone}: ${v.phone.trim()}\n\n${v.msg.trim()}`;
  const upd = (k: keyof typeof v, val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    setErr((e) => ({ ...e, [k]: undefined }));
  };

  return (
    <div className="h-full rounded-[24px] bg-forest p-6 text-white sm:p-9">
      <h3 className="font-display text-[24px] font-extrabold tracking-tight">{c.formTitle}</h3>
      {done ? (
        <div className="mt-6 animate-pop" role="status">
          <CheckCircle2 className="h-8 w-8 text-leaf" />
          <p className="mt-3 text-xl font-bold">{f.successTitle}</p>
          <p className="mt-1 text-white/75">{f.successText}</p>
          <pre className="mt-5 whitespace-pre-wrap rounded-2xl bg-white/10 p-4 font-sans text-[14px] leading-relaxed">{text}</pre>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <WhatsAppIcon /> {f.sendWa}
            </a>
            <button type="button" className="btn-ghost-light" onClick={() => setDone(false)}>
              {f.edit}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
          {(
            [
              ["name", c.name, "text", "name"],
              ["phone", f.phone, "tel", "tel"],
            ] as const
          ).map(([k, label, type, ac]) => (
            <div key={k}>
              <label htmlFor={`cf-${k}`} className="mb-1.5 block text-sm font-semibold text-white/85">
                {label} *
              </label>
              <input
                id={`cf-${k}`}
                type={type}
                autoComplete={ac}
                value={v[k]}
                onChange={(e) => upd(k, e.target.value)}
                aria-invalid={!!err[k]}
                aria-describedby={err[k] ? `cf-${k}-e` : undefined}
                className={`field border-transparent ${err[k] ? "field-error" : ""}`}
              />
              {err[k] && <p id={`cf-${k}-e`} className="mt-1.5 text-sm text-[#ffb4a8]">{err[k]}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="cf-msg" className="mb-1.5 block text-sm font-semibold text-white/85">
              {c.msg} *
            </label>
            <textarea
              id="cf-msg"
              rows={5}
              value={v.msg}
              onChange={(e) => upd("msg", e.target.value)}
              aria-invalid={!!err.msg}
              aria-describedby={err.msg ? "cf-msg-e" : undefined}
              className={`field h-auto border-transparent py-3 ${err.msg ? "field-error" : ""}`}
            />
            {err.msg && <p id="cf-msg-e" className="mt-1.5 text-sm text-[#ffb4a8]">{err.msg}</p>}
          </div>
          <button type="submit" className="btn-light mt-2 justify-self-start">
            {c.send}
          </button>
        </form>
      )}
    </div>
  );
}

function MapArt() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="600" height="360" fill="#E7EDE3" />
      <path d="M-20 250 C120 200 200 300 330 240 S520 150 640 190" stroke="#C9DCEB" strokeWidth="26" fill="none" />
      <g fill="#D9E3D3">
        <rect x="40" y="40" width="120" height="70" rx="10" /><rect x="190" y="30" width="90" height="90" rx="10" /><rect x="420" y="40" width="140" height="80" rx="10" />
        <rect x="60" y="150" width="90" height="60" rx="10" /><rect x="430" y="230" width="120" height="90" rx="10" /><rect x="200" y="290" width="110" height="60" rx="10" />
      </g>
      <circle cx="350" cy="120" r="44" fill="#CFE3C4" />
      <g stroke="#fff" strokeWidth="12" fill="none" strokeLinecap="round">
        <path d="M0 135 H600" /><path d="M300 0 V360" /><path d="M0 0 L600 360" strokeWidth="8" /><path d="M180 360 L420 0" strokeWidth="8" />
      </g>
    </svg>
  );
}
