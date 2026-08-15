"use client";

import { useState } from "react";
import { wa } from "@/lib/site";
import { submitInquiryAction } from "@/app/actions";
import { CheckIcon, ArrowRight, WhatsAppIcon } from "@/components/Icons";
import { clsx } from "@/lib/clsx";

const SERVICES = [
  "Umrah Package",
  "Visit Visa",
  "International Tour",
  "Flight Booking",
  "Hotel Reservation",
  "Travel Consultation",
];

type Errors = Partial<Record<"name" | "phone" | "email" | "service", boolean>>;

export default function ContactForm({ defaultService }: { defaultService?: string }) {
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    service: defaultService ?? "",
    message: "",
  });

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: false }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!values.name.trim()) next.name = true;
    if (!values.phone.trim()) next.phone = true;
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = true;
    if (!values.service) next.service = true;
    setErrors(next);
    if (Object.keys(next).length) return;

    // Automatically capture lead in DB
    await submitInquiryAction({
      name: values.name,
      phone: values.phone,
      email: values.email || undefined,
      type: "contact",
      details: `Service: ${values.service} | Message: ${values.message}`,
    });

    const lines = [
      "Assalam-o-Alaikum, I'd like to inquire.",
      "",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      ...(values.email ? [`Email: ${values.email}`] : []),
      `Service: ${values.service}`,
      ...(values.message ? [`Message: ${values.message}`] : []),
    ];
    window.open(wa(lines.join("\n")), "_blank", "noopener");
    setDone(true);
  };

  const inputCls = (err?: boolean) =>
    clsx(
      "w-full rounded-sm2 border-[1.5px] bg-surface px-4 py-3.5 font-body text-[0.98rem] text-ink outline-none transition focus:border-primary-500 focus:bg-white focus:shadow-[0_0_0_4px_rgba(14,105,178,.12)]",
      err ? "border-[#E5484D] bg-[#FEF2F2]" : "border-ink/10"
    );

  if (done) {
    return (
      <div className="rounded-xl2 bg-white p-8 text-center shadow-lg2 sm:p-10">
        <span className="mx-auto mb-[18px] grid h-[68px] w-[68px] place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#2BE36F,#128C7E)" }}>
          <CheckIcon className="h-[34px] w-[34px]" />
        </span>
        <h3 className="mb-2 text-ink">Inquiry received!</h3>
        <p className="text-ink-soft">
          Thank you, {values.name.split(" ")[0] || "friend"}. We&rsquo;ve registered your inquiry in our database and opened WhatsApp with your details.
        </p>
        <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg mt-5">
          <WhatsAppIcon className="h-5 w-5" />
          Open WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-xl2 bg-white p-6 shadow-lg2 sm:p-10">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name} msg="Please enter your name.">
          <input className={inputCls(errors.name)} type="text" placeholder="Your name" value={values.name} onChange={set("name")} />
        </Field>
        <Field label="WhatsApp / Phone" required error={errors.phone} msg="Please enter a contact number.">
          <input className={inputCls(errors.phone)} type="tel" placeholder="03xx xxxxxxx" value={values.phone} onChange={set("phone")} />
        </Field>
        <Field label="Email" error={errors.email} msg="Enter a valid email.">
          <input className={inputCls(errors.email)} type="email" placeholder="you@email.com" value={values.email} onChange={set("email")} />
        </Field>
        <Field label="Service" required error={errors.service} msg="Please choose a service.">
          <select className={inputCls(errors.service)} value={values.service} onChange={set("service")}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Message" className="mt-4">
        <textarea
          className={clsx(inputCls(), "min-h-[120px] resize-y")}
          placeholder="Tell us your travel dates, budget and number of travellers..."
          value={values.message}
          onChange={set("message")}
        />
      </Field>

      <button type="submit" className="btn btn-primary btn-lg mt-5 w-full">
        Send Inquiry
        <ArrowRight className="h-[18px] w-[18px]" />
      </button>
      <p className="mt-3.5 text-center text-[0.82rem] text-ink-faint">
        Prefer to chat?{" "}
        <a href={wa()} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-500">
          Message us on WhatsApp &rarr;
        </a>
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  msg,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  error?: boolean;
  msg?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block font-display text-[0.86rem] font-semibold text-ink">
        {label} {required && <span className="text-primary-500">*</span>}
      </label>
      {children}
      {error && msg ? <p className="mt-1.5 text-[0.8rem] text-[#E5484D]">{msg}</p> : null}
    </div>
  );
}
