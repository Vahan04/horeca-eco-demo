"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { CheckCircle2, Paperclip, Pencil, RotateCcw, X } from "lucide-react";
import { categories, products } from "@/data/products";
import { useLang } from "@/lib/providers";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./Brand";

type Values = { business: string; person: string; phone: string; product: string; qty: number; message: string };
type Errors = Partial<Record<"business" | "person" | "phone" | "product", string>>;

const empty = (product = ""): Values => ({ business: "", person: "", phone: "", product, qty: 0, message: "" });
const OTHER = "other";

export default function InquiryForm({ defaultProduct = "", onDone }: { defaultProduct?: string; onDone?: () => void }) {
  const { t, tx } = useLang();
  const f = t.form;
  const uid = useId();
  const [v, setV] = useState<Values>(() => empty(defaultProduct));
  const [errors, setErrors] = useState<Errors>({});
  const [logo, setLogo] = useState<{ name: string; url?: string } | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setV((s) => ({ ...s, product: defaultProduct }));
  }, [defaultProduct]);

  useEffect(() => () => {
    if (logo?.url) URL.revokeObjectURL(logo.url);
  }, [logo]);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((s) => ({ ...s, [k]: val }));
    if (k in errors) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!v.business.trim()) e.business = f.required;
    if (!v.person.trim()) e.person = f.required;
    const digits = v.phone.replace(/\D/g, "");
    if (!v.phone.trim()) e.phone = f.required;
    else if (digits.length < 8 || digits.length > 15 || /[^\d+\s()-]/.test(v.phone)) e.phone = f.phoneInvalid;
    if (!v.product) e.product = f.required;
    return e;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const firstBad = (Object.keys(e) as (keyof Errors)[])[0];
    if (firstBad) {
      document.getElementById(`${uid}-${firstBad}`)?.focus();
      return;
    }
    setSent(true);
  };

  const productName = v.product === OTHER ? f.otherProduct : tx(products.find((p) => p.id === v.product)?.name ?? { hy: "", ru: "", en: "" });

  const waText = [
    f.waIntro,
    "",
    `${f.waBusiness}: ${v.business.trim()}`,
    `${f.waPerson}: ${v.person.trim()}`,
    `${f.waPhone}: ${v.phone.trim()}`,
    `${f.waProduct}: ${productName}`,
    `${f.waQty}: ${f.qty[v.qty]}`,
    logo ? `${f.waLogo}: ${logo.name} (${f.waLogoYes})` : "",
    v.message.trim() ? `${f.waMsg}: ${v.message.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const reset = () => {
    setV(empty(defaultProduct));
    setLogo(null);
    setErrors({});
    setSent(false);
  };

  if (sent) {
    return (
      <div className="animate-pop" role="status">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-leaf-600" />
          <div>
            <h3 className="text-xl font-bold">{f.successTitle}</h3>
            <p className="mt-1 text-ink-soft">{f.successText}</p>
          </div>
        </div>
        <pre className="mt-5 whitespace-pre-wrap rounded-2xl bg-forest-50 p-4 font-sans text-[14px] leading-relaxed text-ink">{waText}</pre>
        {logo && <p className="mt-3 text-sm text-ink-soft">{f.successLogo}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn-wa">
            <WhatsAppIcon /> {f.sendWa}
          </a>
          <button type="button" className="btn-ghost" onClick={() => setSent(false)}>
            <Pencil className="h-4 w-4" /> {f.edit}
          </button>
          <button type="button" className="btn-ghost" onClick={onDone ?? reset}>
            <RotateCcw className="h-4 w-4" /> {f.newReq}
          </button>
        </div>
      </div>
    );
  }

  const Err = ({ k }: { k: keyof Errors }) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-red-600">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Errors) => ({
    id: `${uid}-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor={`${uid}-business`}>{f.business} *</label>
        <input {...a11y("business")} className={`field ${errors.business ? "field-error" : ""}`} value={v.business} onChange={(e) => set("business", e.target.value)} autoComplete="organization" />
        <Err k="business" />
      </div>
      <div>
        <label className="label" htmlFor={`${uid}-person`}>{f.person} *</label>
        <input {...a11y("person")} className={`field ${errors.person ? "field-error" : ""}`} value={v.person} onChange={(e) => set("person", e.target.value)} autoComplete="name" />
        <Err k="person" />
      </div>
      <div>
        <label className="label" htmlFor={`${uid}-phone`}>{f.phone} *</label>
        <input {...a11y("phone")} type="tel" inputMode="tel" placeholder="+374 __ __ __ __" className={`field ${errors.phone ? "field-error" : ""}`} value={v.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" />
        <Err k="phone" />
      </div>
      <div>
        <label className="label" htmlFor={`${uid}-product`}>{f.product} *</label>
        <select {...a11y("product")} className={`field ${errors.product ? "field-error" : ""}`} value={v.product} onChange={(e) => set("product", e.target.value)}>
          <option value="">{f.choose}</option>
          {categories.map((c) => (
            <optgroup key={c.id} label={tx(c.name)}>
              {products
                .filter((p) => p.category === c.id)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {tx(p.name)}
                  </option>
                ))}
            </optgroup>
          ))}
          <option value={OTHER}>{f.otherProduct}</option>
        </select>
        <Err k="product" />
      </div>
      <div>
        <label className="label" htmlFor={`${uid}-qty`}>{f.quantity}</label>
        <select id={`${uid}-qty`} className="field" value={v.qty} onChange={(e) => set("qty", Number(e.target.value))}>
          {f.qty.map((q, i) => (
            <option key={q} value={i}>
              {q}
            </option>
          ))}
        </select>
      </div>
      <div>
        <span className="label" id={`${uid}-logo-l`}>{f.logo}</span>
        {logo ? (
          <div className="flex h-12 items-center gap-3 rounded-xl border border-ink/15 bg-white px-3">
            {logo.url ? <img src={logo.url} alt="" className="h-8 w-8 rounded object-contain" /> : <Paperclip className="h-4 w-4 text-ink-mute" />}
            <span className="flex-1 truncate text-sm">{logo.name}</span>
            <button type="button" onClick={() => setLogo(null)} aria-label={f.logoRemove} className="grid h-9 w-9 place-items-center rounded-full hover:bg-forest-50">
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <label className="field flex cursor-pointer items-center gap-2 text-ink-soft hover:border-forest" aria-labelledby={`${uid}-logo-l`}>
            <Paperclip className="h-4 w-4" />
            <span className="font-medium text-forest">{f.logoPick}</span>
            <span className="truncate text-sm text-ink-mute">· {f.logoHint}</span>
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.svg,.pdf,image/*,application/pdf"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setLogo({ name: file.name, url: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined });
                e.target.value = "";
              }}
            />
          </label>
        )}
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor={`${uid}-message`}>{f.message}</label>
        <textarea id={`${uid}-message`} rows={3} placeholder={f.messagePh} className="field h-auto py-3" value={v.message} onChange={(e) => set("message", e.target.value)} />
      </div>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary">
          {f.submit}
        </button>
        <span className="text-sm text-ink-mute">* {f.required}</span>
      </div>
    </form>
  );
}
