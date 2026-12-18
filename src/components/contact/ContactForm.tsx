"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2 } from "lucide-react";
import { services as listedServices } from "@/data/services";

// Listed services plus "Quick Bug Fix", which isn't a listed service but is
// what the blog fix CTAs and App Checker prefill.
const services = [
  ...listedServices.map((s) => s.title),
  "AI Operations Assistant",
  "Hire Developers",
  "Quick Bug Fix",
  "Other / Not Sure",
];

// Older links (local SEO pages, Website Grader emails) use these
// service names; map them to an option in the list so the select is prefilled.
const SERVICE_ALIASES: Record<string, string> = {
  "Law firm website": "Websites & Web Apps",
  "Google Business Profile setup": "SEO, AEO & GEO",
  Website: "Websites & Web Apps",
};

const designPreview = process.env.NEXT_PUBLIC_AMEX_DESIGN_PREVIEW === "1";

const projectSizes = [
  "Small fix or update",
  "New website",
  "Web or mobile app",
  "AI or automation",
  "Ongoing support",
  "Not sure yet",
];

const budgetRanges = ["Under $2,500", "$2,500–$5,000", "$5,000–$15,000", "$15,000+", "Still deciding"];
const timelines = ["As soon as possible", "Within a month", "In 1–3 months", "Flexible"];

type FormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  size: string;
  budget: string;
  timeline: string;
  brief: string;
  message: string;
};

// Prefill from links like /contact?service=...&message=... (used by the blog fix CTA).
// useSearchParams needs a Suspense boundary on prerendered pages; the fallback is
// the same form without prefill, so the initial HTML still contains the form.
export default function ContactForm() {
  return (
    <Suspense fallback={<ContactFormFields />}>
      <ContactFormWithParams />
    </Suspense>
  );
}

function ContactFormWithParams() {
  const params = useSearchParams();
  const raw = params.get("service");
  const message = params.get("message");
  const service = raw
    ? services.includes(raw)
      ? raw
      : (SERVICE_ALIASES[raw] ?? "")
    : "";
  return (
    <ContactFormFields
      key={`${raw}:${message}`}
      initialService={service}
      initialMessage={message ? message.slice(0, 500) : ""}
    />
  );
}

function ContactFormFields({
  initialService = "",
  initialMessage = "",
}: {
  initialService?: string;
  initialMessage?: string;
}) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: initialService,
    size: "",
    budget: "",
    timeline: "",
    brief: "",
    message: initialMessage,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const set =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please include your name and a short project description.");
      return;
    }
    if (designPreview) {
      setSuccess(true);
      return;
    }
    setLoading(true);
    const fullMessage = [
      form.message,
      form.company ? `Company: ${form.company}` : "",
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : "",
      form.size ? `Project size: ${form.size}` : "",
      form.budget ? `Budget (USD): ${form.budget}` : "",
      form.timeline ? `Timeline: ${form.timeline}` : "",
      form.brief ? `Project brief: ${form.brief}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    try {
      const page = window.location.pathname;
      const submit = async (url: string, payload: Record<string, string>, flag: "ok" | "success") => {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(12000),
          keepalive: true,
          body: JSON.stringify(payload),
        });
        return res.ok && (await res.json())[flag] === true;
      };
      const details = { name: form.name.trim(), email: form.email.trim(), service: form.service, message: fullMessage };
      const [stored, notified] = await Promise.all([
        submit("/api/leads", {
          ...details, page, ...Object.fromEntries(["utm_source","utm_medium","utm_campaign"].map(k=>[k,new URLSearchParams(window.location.search).get(k)])), company: form.company, phone: form.phone, budget: form.budget || form.size,
        }, "ok").catch(() => false),
        submit("https://api.web3forms.com/submit", {
          ...details,
          access_key: "6f0ed673-ac8c-4571-b8a1-e02c9fa3773e",
          subject: `New inquiry from ${form.name} — ${form.service || "Not specified"}`,
          from_name: form.name,
          replyto: form.email,
        }, "success").catch(() => false),
      ]);
      if (!stored && !notified) throw new Error("Submission failed");
      setSuccess(true);
      // GA4 conversion tracking
      const w =
        typeof window !== "undefined"
          ? (window as unknown as { gtag?: (...args: unknown[]) => void })
          : undefined;
      if (w && typeof w.gtag === "function") {
        w.gtag("event", "generate_lead", {
          event_category: "contact",
          event_label: form.service,
          form_page: page,
          delivery: stored && notified ? "both" : stored ? "dashboard" : "email",
        });
      }
    } catch {
      setError("Something went wrong. Email us at abhi@amextech.org");
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full bg-white border border-[#dadcd1] rounded-lg px-4 py-3.5 text-base text-[#111111] placeholder-[#666666] focus:outline-none focus:border-[#9a722a] focus:ring-1 focus:ring-[#9a722a]/25 transition-all duration-200";

  if (success) {
    return (
      <div role="status" className="flex flex-col items-center justify-center gap-5 py-16 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#B8860B]/10 border border-[#B8860B]/25 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-[#7A5807]" />
        </div>
        <h3 className="text-2xl font-bold text-[#111111]">{designPreview ? "Preview submitted" : "Message received"}</h3>
        <p className="text-base text-[#111111] max-w-xs leading-7">
          {designPreview ? "This preview did not send a message." : "We’ll review your project details and reply with practical next steps."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {designPreview && (
        <p className="rounded-lg border border-[#ebdfc5] bg-[#f8f0df] px-4 py-2.5 text-sm text-[#5d461c]">
          Preview mode. Submitting the form will only show the confirmation.
        </p>
      )}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#111111] mb-2.5"
          >
            Full Name <span className="text-[#7A5807]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            aria-label="Full name"
            value={form.name}
            onChange={set("name")}
            placeholder="Jane Smith"
            className={inputCls}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#111111] mb-2.5"
          >
            Email <span className="text-[#7A5807]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            required
            type="email"
            autoComplete="email"
            aria-label="Email address"
            value={form.email}
            onChange={set("email")}
            placeholder="you@company.com"
            className={inputCls}
          />
        </div>
      </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-[#111111] mb-2.5"
          >
            Project Type <span className="text-[#7A5807]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={form.service}
            onChange={set("service")}
            className={inputCls}
          >
            <option value="" disabled>
              Select a service...
            </option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[#111111] mb-2.5"
        >
          Project Details <span className="text-[#7A5807]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          maxLength={3000}
          aria-label="Project details"
          value={form.message}
          onChange={set("message")}
          placeholder="A sentence is enough. For example, I need a website where customers can request a quote."
          className={`${inputCls} resize-none`}
        />
      </div>

      <details className="rounded-lg border border-[#ded9cb] px-4 py-3">
        <summary className="cursor-pointer font-medium text-[#111111]">
          Add company, phone, budget or timing <span className="font-normal text-[#625e52]">(optional)</span>
        </summary>
        <div className="mt-5 grid gap-5">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-[#111111] mb-2.5"
          >
            Company / Project Name
          </label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            aria-label="Company or project name"
            value={form.company}
            onChange={set("company")}
            placeholder="Acme Inc. (optional)"
            className={inputCls}
          />
        </div>

      <div>
        <label htmlFor="contact-phone" className="block text-sm font-medium text-[#111111] mb-2.5">
          Phone (optional)
        </label>
        <input
          id="contact-phone"
          type="tel"
          name="phone"
          autoComplete="tel"
          value={form.phone}
          onChange={set("phone")}
          maxLength={35}
          placeholder="Include your country code"
          className={inputCls}
        />
      </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label htmlFor="contact-budget" className="grid gap-2 text-sm font-medium">
              Budget (USD)
              <select id="contact-budget" value={form.budget} onChange={set("budget")} className={inputCls}>
                <option value="">Select a range</option>
                {budgetRanges.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label htmlFor="contact-timeline" className="grid gap-2 text-sm font-medium">
              Target timeline
              <select id="contact-timeline" value={form.timeline} onChange={set("timeline")} className={inputCls}>
                <option value="">Select a timeline</option>
                {timelines.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
          </div>
          <label htmlFor="contact-brief" className="grid gap-2 text-sm font-medium">
            Project brief link
            <input id="contact-brief" type="url" pattern="https?://.*" maxLength={500} value={form.brief} onChange={set("brief")} className={inputCls} placeholder="https://…" />
          </label>
          <div>
            <label
              className="block text-sm font-medium text-[#111111] mb-3.5"
              id="project-size-label"
            >
              Project size
            </label>
            <div
              role="group"
              aria-labelledby="project-size-label"
              className="flex flex-wrap gap-2.5"
            >
              {projectSizes.map((b) => (
                <button
                  key={b}
                  type="button"
                  aria-pressed={form.size === b}
                  onClick={() => setForm((p) => ({ ...p, size: p.size === b ? "" : b }))}
                  className={`text-sm font-medium px-4 py-2 rounded-[5px] border transition-all duration-200 ${
                    form.size === b
                      ? "bg-[#1a1a1a] border-[#1a1a1a] text-white"
                      : "border-[#dadcd1] bg-white text-[#111111] hover:border-[#9a722a] hover:text-[#111111]"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      </details>

      {error && (
        <p
          role="alert"
          className="text-sm text-red-700 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="group mt-1 flex w-full items-center justify-center gap-2 rounded-[5px] bg-[#1a1a1a] py-4 text-base font-medium text-white transition-colors duration-200 hover:bg-[#3d493d] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          "Sending..."
        ) : (
          <>
            Send project brief{" "}
            <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </>
        )}
      </button>
    </form>
  );
}
