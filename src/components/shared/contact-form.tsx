"use client";

import * as React from "react";
import { ContactFormSchema } from "@/lib/validation/schemas";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";

type InquiryType =
  | "Donation & Credit Card Inquiry"
  | "Corporate Giving & Bank Details"
  | "Ethiopian Nonprofit Partnership"
  | "General Inquiry";

interface ContactFormProps {
  initialInquiryType?: InquiryType;
  initialSubject?: string;
  contactEmail?: string;
}

export function ContactForm({
  initialInquiryType = "General Inquiry",
  initialSubject = "",
  contactEmail = "donation@habeshaimpact.org",
}: ContactFormProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [inquiryType, setInquiryType] =
    React.useState<InquiryType>(initialInquiryType);
  const [subject, setSubject] = React.useState(initialSubject);
  const [message, setMessage] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitState, setSubmitState] = React.useState<{
    status: "idle" | "delivered" | "email_ready" | "error";
    message?: string;
  }>({ status: "idle" });

  const targetEmail =
    inquiryType === "General Inquiry" ||
    inquiryType === "Ethiopian Nonprofit Partnership"
      ? "info@habeshaimpact.org"
      : contactEmail;

  const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(
    `[${inquiryType}] ${subject || "Inquiry for Habesha Impact Fund"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTopic: ${inquiryType}\n\n${message}`
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});
    setSubmitState({ status: "idle" });

    const parsed = ContactFormSchema.safeParse({
      name,
      email,
      inquiryType,
      subject,
      message,
      honeypot,
    });

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!errors[key]) {
          errors[key] = issue.message;
        }
      }
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await response.json();

      if (response.status === 200 && data.delivered === true) {
        setSubmitState({
          status: "delivered",
          message:
            data.message ||
            "Thank you for contacting Habesha Impact Fund. Your message has been delivered.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else if (
        response.status === 503 ||
        data.code === "PROVIDER_NOT_CONFIGURED"
      ) {
        setSubmitState({
          status: "email_ready",
          message: `Your message is ready. Click below to send it directly to ${targetEmail}.`,
        });
      } else {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitState({
          status: "error",
          message:
            data.message ||
            "Please review the highlighted fields and try again.",
        });
      }
    } catch {
      setSubmitState({
        status: "email_ready",
        message: `Click below to send your message directly to ${targetEmail}.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "flex h-12 w-full rounded-xl border border-[#e6e2d6] bg-white px-4 text-[14.5px] text-[#0d1410] placeholder:text-[#6b736e]/70 focus:border-[#1f4d36] focus:outline-none focus:ring-2 focus:ring-[#1f4d36]/20";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact Habesha Impact Fund"
      className="v2-form-card grid gap-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website-hp">Do not fill this field</label>
        <input
          id="contact-website-hp"
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-[13px] font-medium text-[#2d3531]"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className={inputClass}
          />
          {fieldErrors.name ? (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-[13px] font-medium text-[#2d3531]"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={inputClass}
          />
          {fieldErrors.email ? (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-inquiry-type"
            className="mb-1.5 block text-[13px] font-medium text-[#2d3531]"
          >
            Topic
          </label>
          <select
            id="contact-inquiry-type"
            name="inquiryType"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value as InquiryType)}
            className={inputClass}
          >
            <option value="General Inquiry">General Inquiry</option>
            <option value="Donation & Credit Card Inquiry">
              Donation &amp; Credit Card Inquiry
            </option>
            <option value="Corporate Giving & Bank Details">
              Corporate Giving &amp; Bank Details
            </option>
            <option value="Ethiopian Nonprofit Partnership">
              Ethiopian Nonprofit Partnership
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-[13px] font-medium text-[#2d3531]"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="How can we assist?"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-invalid={Boolean(fieldErrors.subject)}
            className={inputClass}
          />
          {fieldErrors.subject ? (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {fieldErrors.subject}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-[13px] font-medium text-[#2d3531]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          className="flex min-h-[120px] w-full rounded-xl border border-[#e6e2d6] bg-white p-4 text-[14.5px] text-[#0d1410] placeholder:text-[#6b736e]/70 focus:border-[#1f4d36] focus:outline-none focus:ring-2 focus:ring-[#1f4d36]/20"
        />
        {fieldErrors.message ? (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {submitState.status === "delivered" ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#1f4d36]/25 bg-[#e6efe9] p-4 text-sm text-[#0d1410]"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#1f4d36]"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Message Delivered</p>
            <p className="mt-0.5 text-xs text-[#2d3531]">
              {submitState.message}
            </p>
          </div>
        </div>
      ) : null}

      {submitState.status === "email_ready" ? (
        <div
          role="status"
          className="grid gap-3 rounded-xl border border-[#1f4d36]/25 bg-[#e6efe9] p-4 text-sm text-[#0d1410]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#1f4d36]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Ready to Send to Our Team</p>
              <p className="mt-0.5 text-xs text-[#2d3531]">
                {submitState.message}
              </p>
            </div>
          </div>
          <div>
            <a href={mailtoHref} className="hv-btn-primary py-2.5 text-xs">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Email ({targetEmail})</span>
            </a>
          </div>
        </div>
      ) : null}

      {submitState.status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Unable to Submit Form</p>
            <p className="mt-0.5 text-xs">{submitState.message}</p>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e2d6] pt-4">
        <span className="text-xs text-[#6b736e]">
          Direct email:{" "}
          <a
            href={`mailto:${targetEmail}`}
            className="font-medium text-[#1f4d36] underline underline-offset-2"
          >
            {targetEmail}
          </a>
        </span>
        <button
          type="submit"
          disabled={isSubmitting}
          className="hv-btn-primary"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{isSubmitting ? "Preparing..." : "Send Message"}</span>
        </button>
      </div>
    </form>
  );
}
