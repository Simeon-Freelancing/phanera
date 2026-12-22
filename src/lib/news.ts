import fs from "node:fs";
import path from "node:path";

export type Article = {
  slug: string;
  title: string;
  /** Optional line shown under the title on the article page. */
  standfirst?: string;
  /** One-line summary for cards and search results. */
  summary: string;
  author: { name: string; role?: string; href?: string };
  /** ISO date (year-month) and its display form. */
  date: string;
  dateLabel: string;
  image: string;
  imageAlt: string;
};

/** Newest first. The body of each article lives in src/content/news/<slug>.md. */
export const articles: Article[] = [
  {
    slug: "introducing-phanera-capital",
    title: "Introducing Phanera Capital",
    standfirst:
      "Why we are building an operator-led firm focused solely on African consumer health",
    summary:
      "Why we chose a narrow focus on consumer health in Africa, and what founders and investors can expect from an operator-led firm.",
    author: {
      name: "Rolu Adebola",
      role: "General Partner",
      href: "/team/rolu-adebola",
    },
    date: "2026-12",
    dateLabel: "December 2026",
    image: "/assets/news/introducing-phanera-capital.jpg",
    imageAlt:
      "Two founders at a table discussing a small amber dropper bottle, in front of shelves of health products",
  },
  {
    slug: "who-pays-for-healthcare-in-africa",
    title: "Who pays for healthcare in Africa?",
    summary:
      "In much of Africa, the patient pays in cash at the moment of need. What that means for consumer health brands and the investors who back them.",
    author: { name: "Phanera Capital" },
    date: "2026-12",
    dateLabel: "December 2026",
    image: "/assets/news/who-pays-for-healthcare-in-africa.jpg",
    imageAlt: "A customer paying a pharmacist across the counter of a pharmacy",
  },
  {
    slug: "founders-guide-to-nafdac",
    title: "A founder’s guide to NAFDAC",
    summary:
      "How to classify your product, choose a route to approval and plan for the time and cost involved, for early-stage consumer health founders.",
    author: { name: "Phanera Capital" },
    date: "2026-12",
    dateLabel: "December 2026",
    image: "/assets/news/founders-guide-to-nafdac.jpg",
    imageAlt:
      "A founder ticking off a checklist on a clipboard, beside health products and a blood pressure monitor",
  },
];

export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

/** Reads an article's Markdown body. Server-side only (runs at build time). */
export function getArticleBody(slug: string) {
  return fs.readFileSync(
    path.join(process.cwd(), "src", "content", "news", `${slug}.md`),
    "utf8",
  );
}

export function readingMinutes(markdown: string) {
  const words = markdown
    .replace(/\]\([^)]*\)/g, "]") // ignore link URLs
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
