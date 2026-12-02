import { useState } from "react";
import Icon from "../common/Icon";
import { SERVICES } from "../../data/content";

/* Set VITE_ENQUIRY_ENDPOINT in .env to send enquiries (Formspree, serverless function, CRM webhook…). */
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT || "";

const RULES = {
  name: { test: (v) => v.trim().length > 1, msg: "Please enter your name." },
  email: { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: "Please enter a valid email address." },
  message: { test: (v) => v.trim().length > 9, msg: "Please tell us a little about your project." },
};
const EMPTY = { name: "", email: "", company: "", phone: "", service: "", message: "" };

const inputCls = (error) =>
  `min-h-12 w-full rounded-[2px] border bg-white px-3.5 py-3 text-base transition-colors hover:border-[#8ea0b2] focus-visible:border-brand focus-visible:outline-offset-0 ${error ? "border-[#b42318]" : "border-[#c5d0da]"}`;

function Field({ name, label, required = false, error, as = "input", children, ...rest }) {
  const Tag = as;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={`enquiry-${name}`} className="text-[13px] font-semibold">
        {label} {required && <span aria-hidden="true" className="text-brand">*</span>}
      </label>
      <Tag
        id={`enquiry-${name}`}
        name={name}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `err-${name}` : undefined}
        className={`${inputCls(error)} ${as === "textarea" ? "min-h-[96px] resize-y" : ""}`}
        {...rest}
      >
        {children}
      </Tag>
      {error && <p id={`err-${name}`} className="text-[13px] text-[#b42318]">{error}</p>}
    </div>
  );
}

/**
 * Project enquiry form with client-side validation.
 * `full` adds company, phone and service fields (used on the Contact page).
 */
export default function EnquiryForm({ full = false, className = "", defaultService = "" }) {
  const [values, setValues] = useState({ ...EMPTY, service: defaultService });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ text: "", ok: false });

  const validate = (name, value) => (RULES[name] && !RULES[name].test(value) ? RULES[name].msg : "");
  const bind = (name) => ({
    value: values[name],
    error: errors[name],
    onChange: (e) => {
      const value = e.target.value;
      setValues((v) => ({ ...v, [name]: value }));
      if (errors[name]) setErrors((er) => ({ ...er, [name]: validate(name, value) }));
    },
    onBlur: (e) => { if (e.target.value) setErrors((er) => ({ ...er, [name]: validate(name, e.target.value) })); },
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = Object.fromEntries(Object.keys(RULES).map((n) => [n, validate(n, values[n])]));
    setErrors(next);
    const firstBad = Object.keys(next).find((n) => next[n]);
    if (firstBad) {
      setStatus({ text: "Please check the highlighted fields.", ok: false });
      document.getElementById(`enquiry-${firstBad}`)?.focus();
      return;
    }
    if (!ENDPOINT) {
      setStatus({ text: "Thank you. (Development build: the enquiry endpoint is not configured, so this message was not sent.)", ok: false });
      return;
    }
    try {
      setStatus({ text: "Sending…", ok: false });
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(values) });
      if (!res.ok) throw new Error(res.statusText);
      setValues({ ...EMPTY, service: defaultService });
      setStatus({ text: "Thank you — our engineering team will be in touch shortly.", ok: true });
    } catch {
      setStatus({ text: "Sorry, your enquiry could not be sent. Please try again later.", ok: false });
    }
  };

  return (
    <form id="enquiry" noValidate onSubmit={onSubmit}
          className={`grid gap-[18px] rounded-[2px] bg-white px-[22px] py-7 text-ink [--focus:var(--color-brand)] xs:px-7 xs:py-8 lg:px-8 lg:py-9 ${className}`}>
      <p className="font-head text-xl font-bold tracking-[-0.01em]">Project enquiry</p>
      <div className="grid gap-[18px] xs:grid-cols-2">
        <Field name="name" label="Full name" required autoComplete="name" {...bind("name")} />
        <Field name="email" label="Work email" required type="email" autoComplete="email" {...bind("email")} />
      </div>
      {full && (
        <>
          <div className="grid gap-[18px] xs:grid-cols-2">
            <Field name="company" label="Company" autoComplete="organization" {...bind("company")} />
            <Field name="phone" label="Phone" type="tel" autoComplete="tel" {...bind("phone")} />
          </div>
          <Field as="select" name="service" label="Service of interest" {...bind("service")}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </Field>
        </>
      )}
      <Field as="textarea" name="message" label="Project details" required rows={full ? 5 : 3} {...bind("message")} />
      <button type="submit" className="btn btn-primary w-full">Send Enquiry <Icon name="arrow" /></button>
      <p role="status" aria-live="polite" className={`min-h-[1em] text-sm ${status.ok ? "text-[#0b6b3a]" : "text-muted"}`}>{status.text}</p>
    </form>
  );
}
