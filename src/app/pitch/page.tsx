import type { Metadata } from "next";
import { PitchForm } from "@/components/pitch-form";

export const metadata: Metadata = {
  title: "Pitch Your Company | Phanera Capital",
  description:
    "Share your consumer health company details and pitch deck with Phanera Capital.",
};

export default function PitchPage() {
  return (
    <main className="section-space">
      <div className="site-container">
        <p className="eyebrow">For founders</p>
        <h1 className="section-title">Tell us what you’re building.</h1>
        <p className="section-lead">
          Share a few details about your company and include a link to your
          pitch deck. Our team reviews submissions that fit our focus.
        </p>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(250px,.7fr)]">
          <PitchForm />

          <aside className="textured rounded-2xl bg-ink p-7 text-sand shadow-lift sm:p-8">
            <div className="glow -right-20 -top-20 h-60 w-60 bg-teal/50" />
            <h2 className="font-serif text-2xl">What we look for</h2>
            <p className="mt-3 text-[15px] text-sand/85">
              We invest in early-stage consumer health companies across
              Africa, with a preference for teams that have a working product
              and early users or revenue.
            </p>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-[15px] text-sand/85">
              <li>Access and distribution</li>
              <li>Affordability</li>
              <li>Prevention and everyday health</li>
              <li>Care delivery</li>
            </ul>
            <p className="mb-0 mt-6 text-sm text-sand/75">
              Prefer email? Contact us at{" "}
              <a
                className="font-bold text-[#F2C08A]"
                href="mailto:enquiries@phaneracapital.com"
              >
                enquiries@phaneracapital.com
              </a>
              .
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
