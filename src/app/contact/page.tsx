import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import {
  ContactAccent,
  ContactIllustration,
} from "@/components/contact-illustration";

export const metadata: Metadata = {
  title: "Contact | Phanera Capital",
  description:
    "Get in touch with Phanera Capital for investor, partnership, press and general enquiries.",
};

export default function ContactPage() {
  return (
    <main className="pb-24 pt-16 sm:pt-20">
      <div className="site-container">
        <section className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <h1 className="text-[clamp(48px,7vw,84px)] leading-none tracking-tight">
              Talk to <span className="text-teal">us.</span>
            </h1>
            <p className="mt-8 max-w-md text-[18px] leading-[1.8]">
              Whether you’re an investor, a partner, a journalist or a founder
              with a question, we’d like to hear from you. Send us a note and
              the Phanera team will reply.
            </p>
          </div>
          <ContactIllustration className="mx-auto w-full max-w-[440px]" />
        </section>

        <section className="mt-20 grid gap-16 lg:mt-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(240px,.8fr)]">
          <ContactForm />

          <aside className="space-y-12 lg:pt-16">
            <div>
              <ContactAccent className="mb-6 h-16 w-32" />
              <h2 className="text-[24px] font-bold">Prefer email?</h2>
              <p className="mt-3 text-[15px]">
                You can also reach us at
                <br />
                <a href="mailto:enquiries@phaneracapital.com">enquiries@phaneracapital.com</a>
              </p>
              <p className="mt-3 text-[15px]">
                Investors can write to
                <br />
                <a href="mailto:investors@phaneracapital.com">investors@phaneracapital.com</a>
              </p>
            </div>
            <div>
              <h2 className="text-[24px] font-bold">Building something?</h2>
              <p className="mt-3 text-[15px]">
                Founders looking for investment can{" "}
                <Link href="/pitch">submit a pitch</Link>.
              </p>
            </div>
            <div>
              <h2 className="text-[24px] font-bold">Where we are</h2>
              <p className="mt-3 text-[15px]">Lagos, Nigeria</p>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
