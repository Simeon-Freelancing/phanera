"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";

type SubmissionStatus = {
  message: string;
  error: boolean;
};

const initialStatus: SubmissionStatus = {
  message: "We’ll get back to you soon.",
  error: false,
};

const enquiryTypes = ["Investor", "Partner", "Press", "Founder", "Other"];

export function ContactForm() {
  const [status, setStatus] = useState(initialStatus);
  const [isSending, setIsSending] = useState(false);
  const [enquiryType, setEnquiryType] = useState("");

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setStatus({ message: "Sending your message…", error: false });

    const form = event.currentTarget;
    const message = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Your message could not be sent.");
      }

      form.reset();
      setEnquiryType("");
      setStatus({
        message: "Thank you. Your message has been sent to the Phanera team.",
        error: false,
      });
    } catch (error) {
      setStatus({
        message:
          error instanceof Error
            ? error.message
            : "Your message could not be sent. Please email enquiries@phaneracapital.com.",
        error: true,
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="max-w-xl" onSubmit={submitMessage}>
      <label className="contact-question" htmlFor="contact-name">
        What’s your name?
      </label>
      <input
        autoComplete="name"
        className="contact-control"
        id="contact-name"
        maxLength={160}
        name="name"
        placeholder="Name"
        required
      />

      <label className="contact-question" htmlFor="contact-email">
        What’s your email address?
      </label>
      <input
        autoComplete="email"
        className="contact-control"
        id="contact-email"
        maxLength={320}
        name="email"
        placeholder="Email address"
        required
        type="email"
      />

      <label className="contact-question" htmlFor="contact-phone">
        What’s your phone number?{" "}
        <span className="font-sans text-[15px] tracking-normal text-muted">
          (optional)
        </span>
      </label>
      <input
        autoComplete="tel"
        className="contact-control"
        id="contact-phone"
        maxLength={40}
        name="phone"
        placeholder="Phone number"
        type="tel"
      />

      <label className="contact-question" htmlFor="contact-type">
        I am a…
      </label>
      <select
        className="contact-control"
        id="contact-type"
        name="enquiryType"
        onChange={(event) => setEnquiryType(event.target.value)}
        required
        value={enquiryType}
      >
        <option disabled value="">
          Select one
        </option>
        {enquiryTypes.map((type) => (
          <option key={type}>{type}</option>
        ))}
      </select>
      {enquiryType === "Founder" && (
        <p className="-mt-5 mb-8 text-sm text-muted">
          Questions are welcome here. If you’d like us to consider your
          company for investment, please{" "}
          <Link className="font-bold" href="/pitch">
            submit a pitch
          </Link>{" "}
          instead.
        </p>
      )}

      <label className="contact-question" htmlFor="contact-message">
        We would love to hear from you
      </label>
      <textarea
        className="contact-control min-h-[180px] resize-y"
        id="contact-message"
        maxLength={5000}
        name="message"
        required
      />

      {/* Honeypot field, hidden from people, catches simple spam bots. */}
      <div aria-hidden="true" className="absolute left-[-10000px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input autoComplete="off" id="contact-website" name="website" tabIndex={-1} />
      </div>

      <button
        className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-transparent px-7 py-3 text-[15px] font-bold text-ink transition-colors hover:bg-ink hover:text-sand disabled:cursor-wait disabled:opacity-60"
        disabled={isSending}
        type="submit"
      >
        {isSending ? "Sending…" : "Submit"}
      </button>
      <p
        aria-live="polite"
        className={`mb-0 mt-5 text-[15px] ${status.error ? "text-red-700" : "text-ink"}`}
      >
        {status.message}
      </p>
    </form>
  );
}
