import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { SectionCurve } from "@/components/section-curve";

export function SiteFooter() {
  return (
    <footer className="relative bg-[#0A2226] py-14 text-sm text-sand/75">
      <SectionCurve className="text-[#0A2226]" position="top" />
      <div className="site-container">
        <div className="grid gap-10 border-b border-sand/15 pb-9 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Link
              className="mb-3.5 flex items-center gap-3 font-serif text-[21px] text-sand no-underline"
              href="/"
            >
              <BrandMark className="h-[38px] w-[38px]" light />
              Phanera Capital
            </Link>
            <p className="m-0 max-w-xs">
              Operator-led venture capital for African consumer health. Lagos,
              Nigeria.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-serif text-[17px] text-sand">Explore</h2>
            <ul className="m-0 list-none space-y-2 p-0">
              <li><Link className="text-sand/80 hover:text-ochre" href="/#about">About</Link></li>
              <li><Link className="text-sand/80 hover:text-ochre" href="/#thesis">Thesis</Link></li>
              <li><Link className="text-sand/80 hover:text-ochre" href="/founders">For founders</Link></li>
              <li><Link className="text-sand/80 hover:text-ochre" href="/team">Team</Link></li>
              <li><Link className="text-sand/80 hover:text-ochre" href="/advisory">Advisory board</Link></li>
              <li><Link className="text-sand/80 hover:text-ochre" href="/portfolio">Portfolio</Link></li>
              <li><Link className="text-sand/80 hover:text-ochre" href="/news">News and insights</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-serif text-[17px] text-sand">Contact</h2>
            <ul className="m-0 list-none space-y-2 p-0">
              <li><a className="text-sand/80 hover:text-ochre" href="mailto:enquiries@phanera.com">enquiries@phanera.com</a></li>
              <li><a className="text-sand/80 hover:text-ochre" href="mailto:investors@phanera.com">investors@phanera.com</a></li>
              <li><Link className="text-sand/80 hover:text-ochre" href="/contact">Contact form</Link></li>
              <li><Link className="text-sand/80 hover:text-ochre" href="/pitch">Pitch your company</Link></li>
            </ul>
          </div>
        </div>
        <div className="space-y-2.5 pt-7 text-[12.5px] leading-[1.7] text-sand/60">
          <p>
            <strong>Important notice.</strong> This website is for information
            only. It is not an offer to sell, or a solicitation of an offer to
            buy, any securities or interest in any fund or investment vehicle
            managed or advised by Phanera Capital, in any jurisdiction. Any such
            offer will be made only to qualified investors through formal
            offering documents, and only where permitted by law.
          </p>
          <p>
            Nothing on this website is investment, legal, tax or accounting
            advice. Past performance is not a guide to future results, and
            investing in early-stage companies carries a high risk, including
            the possible loss of all capital invested. Market data is drawn
            from third-party sources believed to be reliable but has not been
            independently verified.
          </p>
          <p>© {new Date().getFullYear()} Phanera Capital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
