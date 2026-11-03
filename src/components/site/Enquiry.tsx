import { useEffect, useRef, useState, type ReactNode } from "react";
import { contact, productOptions } from "@/config/site";
import { emptyEnquiry, formatEnquiry, validateEnquiry, type Enquiry as E, type EnquiryErrors } from "@/lib/enquiry";

type Status =
  | { kind: "idle" }
  | { kind: "copied" }
  | { kind: "copyFailed"; text: string }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error" };

export function Enquiry({ selected, selectNonce }: { selected: string; selectNonce: number }) {
  const [v, setV] = useState<E>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const hasEndpoint = Boolean(contact.formEndpoint);

  useEffect(() => {
    if (selected) {
      setV((s) => ({ ...s, product: selected }));
      setErrors((e) => ({ ...e, product: undefined }));
    }
  }, [selected, selectNonce]);

  const set = (k: keyof E) => (ev: { target: { value: string } }) => {
    setV((s) => ({ ...s, [k]: ev.target.value }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const blur = (k: keyof E) => () => setErrors((e) => ({ ...e, [k]: validateEnquiry(v)[k] }));

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const err = validateEnquiry(v);
    setErrors(err);
    const first = Object.keys(err)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (hasEndpoint) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch(contact.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
        if (!res.ok) throw new Error(String(res.status));
        setStatus({ kind: "sent" });
        setV(emptyEnquiry);
      } catch {
        setStatus({ kind: "error" });
      }
      return;
    }
    const text = formatEnquiry(v);
    try {
      await navigator.clipboard.writeText(text);
      setStatus({ kind: "copied" });
    } catch {
      setStatus({ kind: "copyFailed", text });
    }
  }

  const phoneOk = contact.phone.replace(/\D/g, "").length >= 7;
  const waOk = /^\d{8,15}$/.test(contact.whatsapp);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email);

  return (
    <section id="enquiry" className="section-y bg-paper text-ink" aria-labelledby="enq-title">
      <div className="container-x grid gap-14 lg:grid-cols-[2fr_3fr] lg:gap-24">
        <div>
          <p className="eyebrow text-ink-soft">Bulk & Wholesale Enquiries</p>
          <h2 id="enq-title" className="display-md mt-5">Let’s discuss your supply requirements.</h2>
          <p className="mt-6 max-w-md text-ink-soft">Tell us which product you need, the quantity, and where it should be delivered — we’ll get back to you with the details.</p>
          {(phoneOk || waOk || emailOk || contact.address) && (
            <ul className="mt-10 space-y-3 border-t border-line-light pt-8">
              {phoneOk && <li><a className="font-semibold underline-offset-4 hover:underline" href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>{contact.phone}</a></li>}
              {waOk && <li><a className="font-semibold underline-offset-4 hover:underline" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></li>}
              {emailOk && <li><a className="font-semibold underline-offset-4 hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {contact.address && <li className="text-ink-soft">{contact.address}</li>}
            </ul>
          )}
        </div>

        <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          <Field label="Full name" name="name" required error={errors.name}>
            <input id="name" name="name" autoComplete="name" value={v.name} onChange={set("name")} onBlur={blur("name")} {...aria("name", errors.name)} className={inputCls} />
          </Field>
          <Field label="Business name" name="business">
            <input id="business" name="business" autoComplete="organization" value={v.business} onChange={set("business")} className={inputCls} />
          </Field>
          <Field label="Phone number" name="phone" required error={errors.phone}>
            <input id="phone" name="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} onBlur={blur("phone")} {...aria("phone", errors.phone)} className={inputCls} />
          </Field>
          <Field label="Email" name="email" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" value={v.email} onChange={set("email")} onBlur={blur("email")} {...aria("email", errors.email)} className={inputCls} />
          </Field>
          <Field label="Product" name="product" required error={errors.product}>
            <select id="product" name="product" value={v.product} onChange={set("product")} onBlur={blur("product")} {...aria("product", errors.product)} className={inputCls}>
              <option value="">Select a product</option>
              {productOptions.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Field>
          <Field label="Required quantity" name="quantity">
            <input id="quantity" name="quantity" placeholder="e.g. 2 tonnes per month" value={v.quantity} onChange={set("quantity")} className={inputCls} />
          </Field>
          <Field label="Delivery city" name="city" required error={errors.city} full>
            <input id="city" name="city" autoComplete="address-level2" value={v.city} onChange={set("city")} onBlur={blur("city")} {...aria("city", errors.city)} className={inputCls} />
          </Field>
          <Field label="Message" name="message" full>
            <textarea id="message" name="message" rows={3} value={v.message} onChange={set("message")} className={`${inputCls} resize-y`} />
          </Field>

          <div className="sm:col-span-2">
            <button type="submit" disabled={status.kind === "sending"} className="min-h-12 bg-ink px-8 py-4 font-semibold text-paper transition-opacity hover:opacity-85 disabled:opacity-60">
              {hasEndpoint ? (status.kind === "sending" ? "Sending…" : "Send Enquiry") : "Copy Enquiry"}
            </button>
            {!hasEndpoint && status.kind === "idle" && (
              <p className="mt-4 text-sm text-ink-soft">Online sending isn’t set up yet. This copies your enquiry so you can paste it into a message to us.</p>
            )}
            <div aria-live="polite" className="mt-4 text-sm">
              {status.kind === "copied" && <p>Enquiry copied to your clipboard. <strong>It has not been sent</strong> — please paste it into a message to Hanuman Charcoal Depot.</p>}
              {status.kind === "sent" && <p>Thank you — your enquiry was received.</p>}
              {status.kind === "error" && <p className="text-error-light">Your enquiry could not be sent. Your details are kept — please try again.</p>}
            </div>
            {status.kind === "copyFailed" && (
              <div className="mt-2">
                <p className="text-sm">Copying wasn’t allowed by your browser. Select the text below and copy it manually. It has not been sent.</p>
                <textarea readOnly value={status.text} rows={8} aria-label="Enquiry summary" onFocus={(e) => e.currentTarget.select()} className="mt-3 w-full border border-line-light p-3 font-mono text-sm" />
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

const inputCls = "w-full border-0 border-b border-line-light bg-transparent py-3 text-base text-ink outline-none transition-colors focus:border-ink focus-visible:outline-none aria-[invalid=true]:border-error-light";

function aria(name: string, error?: string) {
  return { "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${name}-error` : undefined } as const;
}

function Field({ label, name, required, error, full, children }: { label: string; name: string; required?: boolean; error?: string | undefined; full?: boolean; children: ReactNode }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="eyebrow text-ink-soft">
        {label} {required ? <span aria-hidden>*</span> : <span className="normal-case tracking-normal">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${name}-error`} className="mt-2 text-sm text-error-light">{error}</p>}
    </div>
  );
}
