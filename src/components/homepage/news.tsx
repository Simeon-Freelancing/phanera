import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { articles, getArticleBody, readingMinutes } from "@/lib/news";

export function News() {
  return (
    <section className="section-space" id="news">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">News and insights</p>
            <h2 className="section-title">From the Phanera desk.</h2>
          </div>
          <Link className="button button-outline" href="/news">
            All articles
          </Link>
        </div>
        <div className="mt-12 grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard
              article={article}
              key={article.slug}
              minutes={readingMinutes(getArticleBody(article.slug))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
