import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { SectionCurve } from "@/components/section-curve";

export function Hero() {
  return (
    <section className="textured bg-ink pb-[140px] pt-[110px] text-sand md:pb-[170px]">
      <div className="glow -left-40 -top-40 h-[480px] w-[480px] bg-teal/40" />
      <div className="glow -right-24 top-1/3 h-[420px] w-[420px] bg-ochre/20" />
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
            <Link className="button button-ochre" href="/pitch">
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
        <div className="relative mx-auto w-full max-w-[360px]">
          <div className="glow inset-8 bg-teal-light/25" />
          <BrandMark className="w-full opacity-95" light />
        </div>
      </div>
      <SectionCurve className="text-sand" />
    </section>
  );
}
