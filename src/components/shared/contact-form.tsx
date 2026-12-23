"use client";

import * as React from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { CopyEmailActions } from "@/components/shared/copy-email-actions";
import { organization } from "@/content/organization";
import { ContactFormSchema } from "@/lib/validation/schemas";
import type { ContactInquiryType } from "@/types";

interface ContactFormProps {
  initialInquiryType?: ContactInquiryType;
  initialSubject?: string;
}

export function ContactForm({
  initialInquiryType = "General Inquiry",
  initialSubject = "",
}: ContactFormProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [inquiryType, setInquiryType] =
    React.useState<ContactInquiryType>(initialInquiryType);
  const [subject, setSubject] = React.useState(initialSubject);
  const [message, setMessage] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitState, setSubmitState] = React.useState<{
    status: "idle" | "delivered" | "email_ready" | "error";
    message?: string;
  }>({ status: "idle" });

  const targetEmail =
    inquiryType === "General Inquiry" || inquiryType === "Ethiopian Nonprofit Partnership"
      ? organization.generalEmail
      : organization.donationEmail;

  const emailBody = `${message}\n\n—\n${name}\n${email}`;
  const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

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
      const firstInvalid = e.currentTarget.elements.namedItem(Object.keys(errors)[0] ?? "");
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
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
        setSubmitState({ status: "delivered" });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else if (response.status === 503 || data.code === "PROVIDER_NOT_CONFIGURED") {
        setSubmitState({ status: "email_ready" });
      } else {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitState({
          status: "error",
          message: data.message || "Something went wrong. Please try again or email us directly.",
        });
      }
    } catch {
      setSubmitState({ status: "email_ready" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorProps = (field: string) => ({
    "aria-invalid": Boolean(fieldErrors[field]),
    "aria-describedby": fieldErrors[field] ? `contact-${field}-error` : undefined,
    className: "input-clean",
  });

  const errorText = (field: string) =>
    fieldErrors[field] ? (
      <p
        id={`contact-${field}-error`}
        role="alert"
        className="mt-1.5 text-xs font-medium text-error"
      >
        {fieldErrors[field]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact Habesha Impact Fund"
      className="grid gap-5"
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
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-ink">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            {...errorProps("name")}
          />
          {errorText("name")}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-ink">
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            {...errorProps("email")}
          />
          {errorText("email")}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-inquiry-type"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Inquiry topic
        </label>
        <select
          id="contact-inquiry-type"
          name="inquiryType"
          value={inquiryType}
          onChange={(e) => setInquiryType(e.target.value as ContactInquiryType)}
          className="input-clean font-medium"
        >
          <option value="General Inquiry">General question</option>
          <option value="Donation & Credit Card Inquiry">Individual donation or tax receipt</option>
          <option value="Corporate Giving & Bank Details">
            Corporate matching, Benevity & bank transfer
          </option>
          <option value="Ethiopian Nonprofit Partnership">
            Ethiopian registered nonprofit partnership
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-ink">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          {...errorProps("subject")}
        />
        {errorText("subject")}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          {...errorProps("message")}
        />
        {errorText("message")}
      </div>

      <div>
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          <Send className="h-4 w-4 text-gold-light" aria-hidden="true" />
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </div>

      {submitState.status === "delivered" ? (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-success/30 bg-success-tint p-4 text-sm font-medium text-success"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          Message sent. Our team will reply by email.
        </div>
      ) : null}

      {submitState.status === "email_ready" ? (
        <div
          role="status"
          className="grid gap-3.5 rounded-xl border border-gold-light bg-gold-tint p-5 text-sm text-ink-soft"
        >
          <p>
            <strong className="font-semibold text-ink">Your message hasn’t been sent yet.</strong>{" "}
            Automated mail relay is not active on this environment—click below to send your
            pre-filled message directly to <strong>{targetEmail}</strong>.
          </p>
          <div>
            <a href={mailtoHref} className="btn-primary !min-h-10 !px-5 !text-xs">
              <Mail className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
              Open the email
            </a>
          </div>
          <CopyEmailActions email={targetEmail} subject={subject} body={emailBody} />
        </div>
      ) : null}

      {submitState.status === "error" ? (
        <p role="alert" className="text-sm font-medium text-error">
          {submitState.message}
        </p>
      ) : null}
    </form>
  );
}
