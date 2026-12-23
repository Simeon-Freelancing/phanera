"use client";

import { type FormEvent, useState } from "react";

type SubmissionStatus = {
  message: string;
  error: boolean;
};

const initialStatus: SubmissionStatus = {
  message: "Fields marked required must be completed.",
  error: false,
};

export function PitchForm() {
  const [status, setStatus] = useState(initialStatus);
  const [isSending, setIsSending] = useState(false);

  async function submitPitch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setStatus({ message: "Sending your pitch…", error: false });

    const form = event.currentTarget;
    const pitch = Object.fromEntries(new FormData(form).entries());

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
            : "Your pitch could not be sent. Please email enquiries@phaneracapital.com.",
        error: true,
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form
      className="surface-card p-6 sm:p-9"
      onSubmit={submitPitch}
    >
      <fieldset className="border-0 p-0">
        <legend className="font-serif text-[26px]">Founder details</legend>
        <div className="mt-5 grid gap-x-4 sm:grid-cols-2">
          <div>
            <label className="form-label" htmlFor="pitch-founder-name">
              Founder name *
            </label>
            <input
              autoComplete="name"
              className="form-control"
              id="pitch-founder-name"
              maxLength={160}
              name="founderName"
              required
            />
          </div>
          <div>
            <label className="form-label" htmlFor="pitch-founder-role">
              Your role *
            </label>
            <input
              autoComplete="organization-title"
              className="form-control"
              id="pitch-founder-role"
              maxLength={120}
              name="founderRole"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="form-label" htmlFor="pitch-email">
              Work email *
            </label>
            <input
              autoComplete="email"
              className="form-control"
              id="pitch-email"
              maxLength={320}
              name="email"
              required
              type="email"
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-5 border-0 border-t border-sand-dark p-0 pt-5">
        <legend className="font-serif text-[26px]">Company details</legend>
        <div className="mt-5 grid gap-x-4 sm:grid-cols-2">
          <div>
            <label className="form-label" htmlFor="pitch-company">
              Company name *
            </label>
            <input
              autoComplete="organization"
              className="form-control"
              id="pitch-company"
              maxLength={160}
              name="company"
              required
            />
          </div>
          <div>
            <label className="form-label" htmlFor="pitch-website">
              Company website
            </label>
            <input
              className="form-control"
              id="pitch-website"
              maxLength={2048}
              name="website"
              placeholder="https://"
              type="url"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="form-label" htmlFor="pitch-markets">
              Headquarters and operating markets *
            </label>
            <input
              className="form-control"
              id="pitch-markets"
              maxLength={1000}
              name="markets"
              placeholder="For example, Lagos, Nigeria; expanding to Ghana"
              required
            />
          </div>
          <div>
            <label className="form-label" htmlFor="pitch-sector">
              Industry / subsector *
            </label>
            <select
              className="form-control"
              defaultValue=""
              id="pitch-sector"
              name="sector"
              required
            >
              <option disabled value="">
                Select a focus area
              </option>
              <option>Access and distribution</option>
              <option>Affordability</option>
              <option>Prevention and everyday health</option>
              <option>Care delivery</option>
              <option>Other consumer health</option>
            </select>
          </div>
          <div>
            <label className="form-label" htmlFor="pitch-stage">
              Company stage *
            </label>
            <select
              className="form-control"
              defaultValue=""
              id="pitch-stage"
              name="stage"
              required
            >
              <option disabled value="">
                Select your stage
              </option>
              <option>Idea / pre-product</option>
              <option>Product in development</option>
              <option>MVP / early users</option>
              <option>Generating revenue</option>
              <option>Scaling</option>
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-5 border-0 border-t border-sand-dark p-0 pt-5">
        <legend className="font-serif text-[26px]">Your company and raise</legend>
        <div className="mt-5">
          <label className="form-label" htmlFor="pitch-overview">
            What are you building, and what problem does it solve? *
          </label>
          <textarea
            className="form-control min-h-[120px] resize-y"
            id="pitch-overview"
            maxLength={5000}
            name="overview"
            required
          />

          <label className="form-label" htmlFor="pitch-traction-model">
            Traction and business model *
          </label>
          <textarea
            className="form-control min-h-[120px] resize-y"
            id="pitch-traction-model"
            maxLength={5000}
            name="tractionModel"
            placeholder="Share key metrics (or say pre-revenue) and how the company earns revenue."
            required
          />

          <label className="form-label" htmlFor="pitch-fundraise">
            What are you raising, and how will you use the funds? *
          </label>
          <textarea
            className="form-control min-h-[100px] resize-y"
            id="pitch-fundraise"
            maxLength={3000}
            name="fundraise"
            placeholder="Include the round and target amount, if known."
            required
          />

          <label className="form-label" htmlFor="pitch-deck-link">
            Pitch deck link *
          </label>
          <input
            className="form-control"
            id="pitch-deck-link"
            maxLength={2048}
            name="deckLink"
            placeholder="https://"
            required
            type="url"
          />
          <p className="-mt-2 mb-4 text-xs text-muted">
            Share a link the Phanera team can access.
          </p>
        </div>
      </fieldset>

      <button
        className="button button-ochre mt-1 disabled:cursor-wait disabled:opacity-60"
        disabled={isSending}
        type="submit"
      >
        {isSending ? "Sending…" : "Submit your pitch"}
      </button>
      <p
        aria-live="polite"
        className={`mb-0 mt-3.5 text-[12.5px] ${status.error ? "text-red-700" : "text-muted"}`}
      >
        {status.message}
      </p>
    </form>
  );
}
