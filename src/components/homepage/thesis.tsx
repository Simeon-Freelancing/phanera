import { SectionCurve } from "@/components/section-curve";
import { investmentThemes, thesisStats } from "@/lib/content";

export function Thesis() {
  return (
    <section className="section-space relative bg-white" id="thesis">
      <SectionCurve className="text-white" position="top" variant="arc" />
      <div className="site-container">
        <p className="eyebrow">Our thesis</p>
        <h2 className="section-title">
          In Africa, the consumer is the main payer for health care.
        </h2>
        <p className="section-lead">
          When people pay for health care themselves, products that make care
          easier to reach, cheaper and more trustworthy can grow fast. The
          market is large but fragmented. That is where young companies win,
          and where pharma companies, insurers and distributors come to buy.
        </p>
        <div className="my-12 grid gap-8 md:my-14 md:grid-cols-3">
          {thesisStats.map((stat) => (
            <div className="reveal border-t-4 border-ochre pt-[18px]" key={stat.figure}>
              <strong className="block font-serif text-[46px] font-normal leading-none text-ink">
                {stat.figure}
              </strong>
              <span className="mt-2.5 block text-[15px] text-muted">
                {stat.text}
              </span>
            </div>
          ))}
        </div>
        <h3 className="mb-6 text-[28px]">
          One sector, four places where value is created
        </h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {investmentThemes.map((theme, index) => (
            <article
              className="lift reveal rounded-2xl border-b-4 border-teal bg-sand p-6"
              key={theme.title}
            >
              <span className="font-serif text-[15px] text-ochre">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4 className="mb-3 mt-2.5 text-[22px]">{theme.title}</h4>
              <p className="m-0 text-[15px] text-muted">{theme.description}</p>
            </article>
          ))}
        </div>
        <p className="mt-7 max-w-4xl text-xs text-muted">
          Sources: Federal Ministry of Health, National Health Accounts
          2023–2024 (reported December 2025); KPMG Nigeria, Repositioning
          Nigeria&apos;s Pharmaceutical Industry (2026). The map guides our
          choices; it does not limit them.
        </p>
      </div>
      <SectionCurve className="text-sand" />
    </section>
  );
}
