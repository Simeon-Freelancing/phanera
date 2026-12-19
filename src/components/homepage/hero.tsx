import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink py-[110px] text-sand md:pb-[120px] md:pt-[110px]">
      <div className="site-container grid items-center gap-10 md:grid-cols-[1.25fr_.75fr]">
        <div>
          <p className="eyebrow mb-[18px] text-teal-light">
            Early-stage venture capital
          </p>
          <h1 className="max-w-3xl text-[clamp(40px,6vw,68px)] tracking-tight">
            Operator-led venture capital for African consumer health.
          </h1>
          <hr className="section-rule" />
          <p className="m-0 max-w-xl text-xl text-sand/90">
            We back early-stage consumer health companies in Africa and work
            alongside their founders, from first cheque to Series A or
            acquisition.
          </p>
          <div className="mt-[38px] flex flex-wrap gap-3.5">
            <Link className="button button-ochre" href="/#contact">
              Pitch your company
            </Link>
            <Link className="button button-ghost" href="/#investors">
              Invest with us
            </Link>
          </div>
          <p className="mt-12 text-[13px] tracking-[.08em] text-sand/60">
            Consumer health only · Africa first · Operators first
          </p>
        </div>
        <BrandMark className="mx-auto w-full max-w-[360px] opacity-95" light />
      </div>
    </section>
  );
}
