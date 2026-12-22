"use client";

import { useState } from "react";

/** WHO Global Health Observatory, 2024, as compiled by africa-api.com. */
const data = [
  { country: "Cameroon", value: 68.5 },
  { country: "Nigeria", value: 59.1 },
  { country: "Egypt", value: 58.4 },
  { country: "DR Congo", value: 47.9 },
  { country: "Ethiopia", value: 46 },
  { country: "Senegal", value: 42.5 },
  { country: "Morocco", value: 35.3 },
  { country: "Uganda", value: 31.8 },
  { country: "Côte d’Ivoire", value: 30.9 },
  { country: "Kenya", value: 25.2 },
  { country: "Tanzania", value: 24.4 },
  { country: "Ghana", value: 21.6 },
  { country: "South Africa", value: 6.7 },
  { country: "Botswana", value: 4.3 },
  { country: "Rwanda", value: 2.9 },
];

const SCALE_MAX = 70;
const BENCHMARK = 20;
const TICKS = [0, 20, 40, 60];
const HIGHLIGHT = "Nigeria";
/** Countries that carry a printed value; the rest are on hover and in the table. */
const LABELLED = new Set(["Cameroon", "Nigeria", "Rwanda"]);

const pct = (value: number) => `${(value / SCALE_MAX) * 100}%`;
const format = (value: number) => `${value.toLocaleString("en-GB")}%`;

function describe(country: string, value: number) {
  const diff = Math.round((value - BENCHMARK) * 10) / 10;
  const relation =
    diff > 0
      ? `${diff} points above`
      : diff < 0
        ? `${Math.abs(diff)} points below`
        : "at";
  return `${country}: ${format(value)} of health spending paid out of pocket, ${relation} the WHO benchmark`;
}

export function OutOfPocketChart() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <figure className="my-10 rounded-2xl bg-white p-5 shadow-soft sm:p-7">
      <figcaption>
        <p className="m-0 font-serif text-[21px] leading-snug text-ink">
          Who pays at the counter varies widely across Africa
        </p>
        <p className="m-0 mt-1 text-[14px] text-muted">
          Out-of-pocket share of current health spending, selected countries,
          2024. <span className="font-bold text-[#C47320]">Nigeria</span>{" "}
          highlighted.
        </p>
      </figcaption>

      <div className="relative mt-6 text-[13px] [--label:92px] sm:[--label:112px]">
        {/* Gridlines and the benchmark line run behind every row. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[calc(var(--label)+12px)] right-0"
        >
          {TICKS.map((tick) => (
            <span
              className="absolute inset-y-0 w-px bg-sand-dark"
              key={tick}
              style={{ left: pct(tick) }}
            />
          ))}
          <span
            className="absolute inset-y-0 z-[2] border-l-[1.5px] border-dashed border-muted"
            style={{ left: pct(BENCHMARK) }}
          />
        </div>

        <ul aria-label="Out-of-pocket share by country" className="m-0 list-none space-y-1.5 p-0">
          {data.map(({ country, value }) => {
            const isHighlight = country === HIGHLIGHT;
            const isActive = active === country;
            const showValue = LABELLED.has(country) || isActive;
            const inside = value / SCALE_MAX > 0.6;
            return (
              <li
                aria-label={describe(country, value)}
                className="grid cursor-default grid-cols-[var(--label)_minmax(0,1fr)] items-center gap-x-3 rounded outline-none focus-visible:ring-2 focus-visible:ring-teal"
                key={country}
                onBlur={() => setActive(null)}
                onFocus={() => setActive(country)}
                onMouseEnter={() => setActive(country)}
                onMouseLeave={() => setActive(null)}
                tabIndex={0}
              >
                <span
                  className={`truncate text-right ${isHighlight ? "font-bold text-ink" : "text-muted"}`}
                >
                  {country}
                </span>
                <span className="relative flex h-[22px] items-center">
                  <span
                    aria-hidden="true"
                    className={`relative z-[1] flex h-[18px] shrink-0 items-center justify-end rounded-r transition-opacity ${
                      isHighlight ? "bg-[#C47320]" : "bg-teal"
                    } ${active && !isActive ? "opacity-45" : ""}`}
                    style={{ width: pct(value) }}
                  >
                    {/* Long bars carry their value inside, so it never runs off a narrow chart. */}
                    {showValue && inside && (
                      <span
                        className={`px-1.5 text-[12px] font-bold tabular-nums ${
                          isHighlight ? "text-ink" : "text-white"
                        }`}
                      >
                        {format(value)}
                      </span>
                    )}
                  </span>
                  {showValue && !inside && (
                    <span
                      aria-hidden="true"
                      className={`relative z-[3] ml-1.5 whitespace-nowrap tabular-nums ${
                        isHighlight ? "font-bold text-ink" : "text-ink/80"
                      }`}
                    >
                      {format(value)}
                    </span>
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-full z-10 mb-1.5 w-max max-w-[240px] rounded-lg bg-ink px-3 py-2 text-[12.5px] leading-snug text-sand shadow-lift"
                      style={{ left: `min(${pct(value)}, calc(100% - 240px))` }}
                    >
                      <strong className="block">{country}</strong>
                      {format(value)} paid out of pocket
                      <span className="block text-sand/70">
                        {value >= BENCHMARK
                          ? `${Math.round((value - BENCHMARK) * 10) / 10} points above the 20% benchmark`
                          : `${Math.round((BENCHMARK - value) * 10) / 10} points below the 20% benchmark`}
                      </span>
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Axis */}
      <div
        aria-hidden="true"
        className="relative ml-[calc(var(--label)+12px)] mt-2 h-10 text-[12px] text-muted [--label:92px] sm:[--label:112px]"
      >
        {TICKS.map((tick) => (
          <span
            className="absolute -translate-x-1/2 tabular-nums"
            key={tick}
            style={{ left: pct(tick) }}
          >
            {tick}%
          </span>
        ))}
        <span
          className="absolute top-5 -translate-x-1/2 whitespace-nowrap font-bold text-ink/75"
          style={{ left: pct(BENCHMARK) }}
        >
          WHO benchmark 20%
        </span>
      </div>

      <details className="mt-4 text-[13px]">
        <summary className="cursor-pointer font-bold text-teal">
          Show the data as a table
        </summary>
        <table className="mt-3 w-full max-w-sm border-collapse text-left">
          <thead>
            <tr className="border-b border-sand-dark">
              <th className="py-1.5 font-bold" scope="col">Country</th>
              <th className="py-1.5 text-right font-bold" scope="col">Out-of-pocket share</th>
            </tr>
          </thead>
          <tbody>
            {data.map(({ country, value }) => (
              <tr className="border-b border-sand-dark/70" key={country}>
                <th className="py-1.5 font-normal" scope="row">{country}</th>
                <td className="py-1.5 text-right tabular-nums">{format(value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <p className="m-0 mt-4 text-[12.5px] text-muted">
        Source: WHO data for 2024 as compiled by africa-api.com; selected
        countries. These are WHO modelled estimates; Nigeria’s own National
        Health Accounts put its 2024 share at 58.3%.
      </p>
    </figure>
  );
}
