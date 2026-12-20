import Link from "next/link";

const supportAreas = [
  {
    title: "Operations and strategy",
    description:
      "KPIs, reporting, unit economics and team building, from partners who have run P&Ls in Nigeria for over a decade.",
  },
  {
    title: "Regulation and compliance",
    description:
      "A clinical partner and compliance specialists help each company meet NAFDAC, PCN, MDCN and NHIA requirements.",
  },
  {
    title: "Partnerships and distribution",
    description:
      "Introductions to pharmacies, insurers, employers, hospitals and corporates that can become channels or customers.",
  },
  {
    title: "Capital and exit readiness",
    description:
      "Investor updates, data rooms, and introductions to follow-on investors and strategic acquirers.",
  },
];

const journey = [
  {
    stage: "Invest",
    title: "An early cheque",
    description:
      "We back post-MVP companies and keep reserves to support our strongest founders again in later rounds.",
  },
  {
    stage: "Build",
    title: "Hands-on support",
    description:
      "We work alongside you on operations, regulation, distribution, hiring and reporting.",
  },
  {
    stage: "Exit",
    title: "The next milestone",
    description:
      "We prepare you for a Series A, a strategic sale or new investors, with a clear path to get there.",
  },
];

export default function Founders() {
  return (
    <section className="section-space textured bg-teal text-sand" id="founders">
      <div className="glow -right-40 -top-32 h-[520px] w-[520px] bg-teal-light/40" />
      <div className="glow -bottom-40 -left-32 h-[460px] w-[460px] bg-ink/40" />
      <div className="site-container">
        <p className="eyebrow text-[#F2C08A]">For founders</p>
        <h2 className="section-title">
          Capital, plus an operating partner in the room.
        </h2>
        <p className="section-lead text-sand/85">
          We invest early and then do the work with you. Here is how we help our
          companies grow.
        </p>
        <div className="mt-12 grid gap-[22px] md:grid-cols-2">
          {supportAreas.map((area) => (
            <article
              className="reveal rounded-2xl border-l-4 border-ochre bg-ink/35 p-8 shadow-[0_18px_40px_-24px_rgba(0,0,0,.5)] backdrop-blur-sm"
              key={area.title}
            >
              <h3 className="mb-2.5 text-2xl">{area.title}</h3>
              <p className="m-0 text-base text-sand/90">{area.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 grid border-t border-sand/30 md:grid-cols-3">
          {journey.map((step) => (
            <article className="pb-0 pt-6 md:pr-6" key={step.stage}>
              <small className="text-xs font-bold uppercase tracking-[.12em] text-[#F2C08A]">
                {step.stage}
              </small>
              <h3 className="mb-2 mt-1.5 text-2xl">{step.title}</h3>
              <p className="m-0 text-[15px] text-sand/85">{step.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 grid items-start gap-10 md:grid-cols-[.9fr_1.1fr]">
          <div>
            <h3 className="text-[28px]">What we look for</h3>
            <hr className="section-rule" />
            <Link className="button button-ochre" href="/pitch">
              Send us your pitch
            </Link>
          </div>
          <ul className="m-0 list-none p-0">
            {[
              "A consumer health company that fits one of our four themes",
              "A working product, with early users or revenue",
              "Founders who want an operating partner, not just a cheque",
              "Based in Africa, or a strong case elsewhere in Africa",
            ].map((item) => (
              <li
                className="relative border-b border-sand/20 py-3 pl-[34px] before:absolute before:left-1 before:top-5 before:h-3.5 before:w-3.5 before:rotate-[-20deg] before:rounded-[50%_0] before:bg-ochre before:content-['']"
                key={item}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
