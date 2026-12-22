"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "@/components/brand-mark";

const links = [
  { href: "/#about", label: "About" },
  // { href: "/#thesis", label: "Thesis" },
  { href: "/founders", label: "For founders" },
  { href: "/team", label: "Team" },
  { href: "/advisory", label: "Advisory board" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ink/[.97] text-sand backdrop-blur-md">
      <div className="site-container flex h-[72px] items-center justify-between">
        <Link
          aria-label="Phanera Capital home"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap font-serif text-[21px] text-sand no-underline"
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark className="h-[38px] w-[38px]" light />
          Phanera Capital
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="block border-0 bg-transparent text-[26px] text-sand xl:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <nav
          aria-label="Main navigation"
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-[72px] flex-col items-start gap-4 bg-ink px-7 pb-6 pt-5 xl:static xl:flex xl:flex-row xl:items-center xl:gap-5 xl:bg-transparent xl:p-0`}
        >
          {links.map((link) => (
            <Link
              className="whitespace-nowrap text-sm text-sand/85 no-underline transition-colors hover:text-ochre"
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="button button-ochre shrink-0 whitespace-nowrap px-[18px] py-2 text-sm"
            href="/pitch"
            onClick={() => setMenuOpen(false)}
          >
            Pitch us
          </Link>
        </nav>
      </div>
    </header>
  );
}
