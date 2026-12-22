import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { articles, getArticleBody, readingMinutes } from "@/lib/news";

export const metadata: Metadata = {
  title: "News and Insights | Phanera Capital",
  description:
    "Articles from Phanera Capital on consumer health, regulation and building companies in Africa.",
};

export default function NewsPage() {
  return (
    <main className="section-space">
      <div className="site-container">
        <p className="eyebrow">News and insights</p>
        <h1 className="section-title">From the Phanera desk.</h1>
        <p className="section-lead">
          What we are learning about consumer health in Africa, and practical
          notes for the founders building in it.
        </p>
        <div className="mt-12 grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <ArticleCard
              article={article}
              key={article.slug}
              minutes={readingMinutes(getArticleBody(article.slug))}
              priority={index < 3}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
