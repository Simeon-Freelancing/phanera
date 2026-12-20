import Image from "next/image";
import { portfolioCompanies } from "@/lib/content";

export function Portfolio() {
  return (
    <main className="section-space">
      <div className="site-container">
        <p className="eyebrow">Portfolio</p>
        <h1 className="section-title">The companies we back.</h1>
        <p className="section-lead">
          Companies building accessible, everyday healthcare solutions.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioCompanies.map((company, index) => (
            <article
              className="flex min-h-[220px] flex-col gap-3.5 rounded border border-sand-dark bg-white p-7"
              key={`${company.theme}-${index}`}
            >
              {company.logo ? (
                <div className="relative h-36 w-36">
                  <Image
                    alt={`${company.name} logo`}
                    className="object-contain"
                    fill
                    sizes="100px"
                    src={company.logo}
                  />
                </div>
              ) : (
                <div
                  aria-label={`${company.name} logo placeholder`}
                  className="flex h-14 w-14 items-center justify-center rounded-lg bg-sand text-center text-[11px] uppercase leading-tight tracking-wide text-muted"
                >
                  Logo
                </div>
              )}
              {/* <h3 className="text-[21px]">{company.name}</h3> */}
              <span className="inline-flex self-start rounded-full bg-[#E3F0EE] px-2.5 py-0.2 text-xs font-bold text-teal">
                {company.theme}
              </span>
              <p className="m-0 text-[14.5px] text-muted">
                {company.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
