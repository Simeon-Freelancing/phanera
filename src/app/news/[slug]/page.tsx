import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article-body";
import { ArticleCard } from "@/components/article-card";
import {
  articles,
  findArticle,
  getArticleBody,
  readingMinutes,
} from "@/lib/news";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    return { title: "Article | Phanera Capital" };
  }

  return {
    title: `${article.title} | Phanera Capital`,
    description: article.summary,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      images: [{ url: article.image, width: 1920, height: 1080, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = findArticle(slug);

  if (!article) {
    notFound();
  }

  const body = getArticleBody(slug);
  const others = articles.filter((other) => other.slug !== slug);

  return (
    <main className="pb-24 pt-12 sm:pt-16">
      <article>
        <header className="site-container">
          <div className="mx-auto max-w-[720px]">
            <Link
              className="font-bold text-teal no-underline hover:underline"
              href="/news"
            >
              <span aria-hidden="true">← </span>
              All news and insights
            </Link>
            <p className="eyebrow mt-10">News and insights</p>
            <h1 className="text-[clamp(34px,5vw,52px)] leading-[1.1] tracking-tight">
              {article.title}
            </h1>
            {article.standfirst && (
              <p className="mb-0 mt-5 text-[20px] leading-snug text-muted">
                {article.standfirst}
              </p>
            )}
            <p className="mb-0 mt-6 flex flex-wrap items-center gap-x-2 text-[14px] text-muted">
              <span>
                By{" "}
                {article.author.href ? (
                  <Link className="font-bold text-ink" href={article.author.href}>
                    {article.author.name}
                  </Link>
                ) : (
                  <span className="font-bold text-ink">{article.author.name}</span>
                )}
                {article.author.role && `, ${article.author.role}`}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>{article.dateLabel}</time>
              <span aria-hidden="true">·</span>
              <span>{readingMinutes(body)} min read</span>
            </p>
          </div>

          <div className="relative mx-auto mt-10 aspect-[16/9] max-w-[1000px] overflow-hidden rounded-3xl bg-ink shadow-lift">
            <Image
              alt={article.imageAlt}
              className="object-cover"
              fill
              priority
              sizes="(max-width: 1056px) 94vw, 1000px"
              src={article.image}
            />
          </div>
        </header>

        <div className="site-container mt-14">
          <div className="mx-auto max-w-[720px]">
            <ArticleBody markdown={body} />
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section aria-labelledby="more-title" className="site-container mt-24">
          <h2 className="mb-8 text-[28px]" id="more-title">
            More from the Phanera desk
          </h2>
          <div className="grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <ArticleCard
                article={other}
                key={other.slug}
                minutes={readingMinutes(getArticleBody(other.slug))}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
