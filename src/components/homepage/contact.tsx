"use client";

import { FormEvent, useState } from "react";

type SubmissionStatus = {
  message: string;
  error: boolean;
};

const initialStatus: SubmissionStatus = {
  message: "We read every pitch and reply to the ones that fit our focus.",
  error: false,
};

export function Contact() {
  const [status, setStatus] = useState(initialStatus);
  const [isSending, setIsSending] = useState(false);

  async function submitPitch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setStatus({ message: "Sending your pitch…", error: false });

    const form = event.currentTarget;
    const formData = new FormData(form);
    const pitch = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/pitch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pitch),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Your pitch could not be sent.");
      }

      form.reset();
      setStatus({
        message: "Thank you. Your pitch has been sent to the Phanera team.",
        error: false,
      });
    } catch (error) {
      setStatus({
        message:
          error instanceof Error
            ? error.message
            : "Your pitch could not be sent. Please email enquiries@phanera.com.",
        error: true,
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="section-space bg-ink text-sand" id="contact">
      <div className="site-container">
        <p className="eyebrow text-teal-light">Get in touch</p>
        <h2 className="section-title">
          Building in consumer health? We would like to hear from you.
        </h2>
        <p className="section-lead text-sand/80">
          Founders, send us your pitch. Investors and partners, write to us or
          book a call.
        </p>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <form
            className="rounded bg-sand p-6 text-ink sm:p-9"
            onSubmit={submitPitch}
          >
            <h3 className="mb-1.5 text-[26px]">Pitch your company</h3>
            <p className="mb-[22px] mt-0 text-sm text-muted">
              Share your details and our team will follow up. Please email your
              pitch deck separately to enquiries@phanera.com.
            </p>
            <div className="grid gap-0 sm:grid-cols-2 sm:gap-4">
              <div>
                <label className="form-label" htmlFor="pitch-name">Your name</label>
                <input className="form-control" id="pitch-name" name="name" required />
              </div>
              <div>
                <label className="form-label" htmlFor="pitch-email">Email</label>
                <input className="form-control" id="pitch-email" name="email" type="email" required />
              </div>
            </div>
            <div className="grid gap-0 sm:grid-cols-2 sm:gap-4">
              <div>
                <label className="form-label" htmlFor="pitch-company">Company</label>
                <input className="form-control" id="pitch-company" name="company" required />
              </div>
              <div>
                <label className="form-label" htmlFor="pitch-website">Website (optional)</label>
                <input className="form-control" id="pitch-website" name="website" placeholder="https://" type="url" />
              </div>
            </div>
            <div className="grid gap-0 sm:grid-cols-2 sm:gap-4">
              <div>
                <label className="form-label" htmlFor="pitch-theme">Theme</label>
                <select className="form-control" defaultValue="Access and distribution" id="pitch-theme" name="theme">
                  <option>Access and distribution</option>
                  <option>Affordability</option>
                  <option>Prevention and everyday health</option>
                  <option>Care delivery</option>
                  <option>Other consumer health</option>
                </select>
              </div>
              <div>
                <label className="form-label" htmlFor="pitch-country">Country</label>
                <input className="form-control" defaultValue="Nigeria" id="pitch-country" name="country" />
              </div>
            </div>
            <label className="form-label" htmlFor="pitch-stage">Where you are today</label>
            <select className="form-control" defaultValue="Working product, early users" id="pitch-stage" name="stage">
              <option>Working product, early users</option>
              <option>Working product, early revenue</option>
              <option>Growing revenue</option>
              <option>Still building the product</option>
            </select>
            <label className="form-label" htmlFor="pitch-description">
              What you are building and why now
            </label>
            <textarea className="form-control min-h-[110px] resize-y" id="pitch-description" name="description" required />
            <button
              className="button button-ochre mt-1 disabled:cursor-wait disabled:opacity-60"
              disabled={isSending}
              type="submit"
            >
              {isSending ? "Sending…" : "Send pitch"}
            </button>
            <p
              aria-live="polite"
              className={`mb-0 mt-3.5 text-[12.5px] ${status.error ? "text-red-700" : "text-muted"}`}
            >
              {status.message}
            </p>
          </form>

          <div className="flex flex-col gap-5">
            <div className="rounded border border-sand/25 p-7">
              <h3 className="mb-2 text-[23px]">Investors</h3>
              <p className="mb-4 mt-0 text-[15px] text-sand/85">
                Family offices, health companies and others interested in
                investing alongside us.
              </p>
              <a className="font-bold text-[#F2C08A]" href="mailto:investors@phanera.com?subject=Investor%20inquiry%20%E2%80%93%20Phanera%20Capital">
                investors@phanera.com
              </a>
            </div>
            <div className="rounded border border-sand/25 p-7">
              <h3 className="mb-2 text-[23px]">Book a call</h3>
              <p className="mb-4 mt-0 text-[15px] text-sand/85">
                Prefer to talk? Pick a time for a short introductory call.
              </p>
              <a className="button button-ghost" href="mailto:enquiries@phanera.com?subject=Book%20a%20call%20with%20Phanera%20Capital">
                Book a call
              </a>
            </div>
            <div className="rounded border border-sand/25 p-7">
              <h3 className="mb-2 text-[23px]">General enquiries</h3>
              <p className="mb-4 mt-0 text-[15px] text-sand/85">
                Partners, press and everyone else.
              </p>
              <a className="font-bold text-[#F2C08A]" href="mailto:enquiries@phanera.com">
                enquiries@phanera.com
              </a>
              <p className="mb-0 mt-3.5 text-[15px]">Lagos, Nigeria</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
