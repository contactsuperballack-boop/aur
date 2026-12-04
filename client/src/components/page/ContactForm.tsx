import { ArrowUpRight, Check } from "lucide-react";
import { FormEvent, useState } from "react";
import { enquiryInterestOptions, enquirySchema } from "@shared/enquiry";
import { mailtoLink, whatsappLink } from "@/lib/booking";

export function ContactForm({
  interestLabel,
  projectSlug,
  propertySlug,
  serviceSlug,
  mode = "enquiry",
}: {
  interestLabel?: string;
  projectSlug?: string;
  propertySlug?: string;
  serviceSlug?: string;
  /** "visit" turns this into a site-visit request: adds preferred date/time, optional message. */
  mode?: "enquiry" | "visit";
}) {
  const isVisit = mode === "visit";
  // No backend: a valid form becomes a message the visitor sends on WhatsApp or by email.
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<string, string[]>>>({});
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: enquiryInterestOptions[0] as string,
    message: "",
    preferredVisitDate: "",
    preferredVisitTime: "Morning",
    companyWebsite: "", // honeypot — real visitors never see or fill this
  });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setFieldErrors({});

    const { preferredVisitDate, preferredVisitTime, ...rest } = form;
    const about = interestLabel ?? serviceSlug;
    const parsed = enquirySchema.safeParse({
      ...rest,
      ...(isVisit
        ? {
            requestType: "site_visit" as const,
            preferredVisitDate,
            preferredVisitTime: preferredVisitTime as "Morning" | "Afternoon",
            interest: interestLabel ?? "Site visit",
            // The message is optional in visit mode, but the shared schema requires one.
            message: form.message.trim().length >= 10 ? form.message : `Site visit request for ${interestLabel ?? "AJIYA Urban Rise"}.`,
          }
        : {}),
      relatedProjectSlug: projectSlug,
      relatedPropertySlug: propertySlug,
    });

    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    const data = parsed.data;
    const lines = [
      isVisit ? "Hello AJIYA Urban Rise, I’d like to request a site visit." : "Hello AJIYA Urban Rise, I’d like to make an enquiry.",
      "",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Interested in: ${data.interest}`,
    ];
    if (about && about !== data.interest) lines.push(`Regarding: ${about}`);
    if (isVisit) lines.push(`Preferred visit: ${data.preferredVisitDate}, ${data.preferredVisitTime}`);
    lines.push("", "Message:", data.message);
    setDraft({ subject: `${isVisit ? "Site visit request" : "Enquiry"}: ${data.interest}`, body: lines.join("\n") });
  };

  if (draft) {
    return (
      <div className="form-success">
        <div className="success-icon"><Check size={20} /></div>
        <p className="eyebrow text-canopy">One more step</p>
        <h2>Your message is ready, {form.name}.</h2>
        <p>It has not been sent yet. Choose WhatsApp or email, then press send there.{isVisit ? " A visit is only booked once our team confirms it." : ""}</p>
        <div className="flex flex-wrap gap-3">
          <a className="button button--dark" href={whatsappLink(draft.body)} target="_blank" rel="noreferrer">Send on WhatsApp <ArrowUpRight size={16} /></a>
          <a className="button button--dark" href={mailtoLink(draft.subject, draft.body)}>Send by email <ArrowUpRight size={16} /></a>
        </div>
        <button type="button" className="mt-5 text-sm underline" onClick={() => setDraft(null)}>Edit my details</button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={submit} noValidate>
      {(interestLabel || serviceSlug) && (
        <p className="mb-5 text-xs font-semibold uppercase tracking-wide text-canopy">
          Regarding: {interestLabel ?? serviceSlug}
        </p>
      )}
      <div className="form-grid">
        <label>Full name<input required value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="Your name" />{fieldErrors.name && <span className="form-error">{fieldErrors.name[0]}</span>}</label>
        <label>Email address<input required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" />{fieldErrors.email && <span className="form-error">{fieldErrors.email[0]}</span>}</label>
        <label>Phone number<input required value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="+234" />{fieldErrors.phone && <span className="form-error">{fieldErrors.phone[0]}</span>}</label>
        {isVisit
          ? <><label>Preferred date<input required type="date" min={new Date().toISOString().slice(0, 10)} value={form.preferredVisitDate} onChange={(event) => update("preferredVisitDate", event.target.value)} />{fieldErrors.preferredVisitDate && <span className="form-error">{fieldErrors.preferredVisitDate[0]}</span>}</label>
            <label>Preferred time<select value={form.preferredVisitTime} onChange={(event) => update("preferredVisitTime", event.target.value)}><option>Morning</option><option>Afternoon</option></select></label></>
          : <label>What are you interested in?<select value={form.interest} onChange={(event) => update("interest", event.target.value)}>{enquiryInterestOptions.map((option) => <option key={option}>{option}</option>)}</select></label>}
      </div>
      <label className="mt-5 block">{isVisit ? "Anything we should know? (optional)" : "How can we help?"}<textarea required={!isVisit} value={form.message} onChange={(event) => update("message", event.target.value)} placeholder="Tell us a little about what you are exploring." rows={5} />{fieldErrors.message && <span className="form-error">{fieldErrors.message[0]}</span>}</label>
      {/* Honeypot — visually hidden off-screen and removed from tab order. Real visitors
          never see or reach it; a screen-reader user could technically encounter it via
          element-by-element browsing, but aria-hiding a focusable field is itself an ARIA
          violation (aria-hidden must not contain focusable descendants), so this relies on
          off-screen positioning + tabIndex alone, which is the standard valid pattern. */}
      <label className="sr-only" style={{ position: "absolute", left: "-9999px" }}>
        Company website<input tabIndex={-1} autoComplete="off" value={form.companyWebsite} onChange={(event) => update("companyWebsite", event.target.value)} />
      </label>
      <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs leading-5 text-charcoal/45">We only use your details to respond to this enquiry.</p>
        <button className="button button--dark" type="submit">
          {isVisit ? "Prepare visit request" : "Prepare enquiry"} <ArrowUpRight size={16} />
        </button>
      </div>
    </form>
  );
}
