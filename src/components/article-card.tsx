import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/news";

type ArticleCardProps = {
  article: Article;
  minutes: number;
  /** Load the image eagerly (for cards visible on first paint). */
  priority?: boolean;
};

export function ArticleCard({ article, minutes, priority }: ArticleCardProps) {
  return (
    <Link
      className="lift reveal group block rounded-2xl text-ink no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      href={`/news/${article.slug}`}
    >
      <article className="surface-card flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[16/9] bg-ink">
          <Image
            alt={article.imageAlt}
            className="object-cover"
            fill
            priority={priority}
            sizes="(max-width: 768px) 90vw, 360px"
            src={article.image}
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="m-0 text-[12.5px] font-bold uppercase tracking-[.1em] text-muted">
            <time dateTime={article.date}>{article.dateLabel}</time>
            <span aria-hidden="true"> · </span>
            {minutes} min read
          </p>
          <h3 className="mb-2.5 mt-2.5 text-[21px]">{article.title}</h3>
          <p className="mb-4 mt-0 text-[15px] text-muted">{article.summary}</p>
          <span className="mt-auto text-sm font-bold text-teal">
            Read article{" "}
            <span
              aria-hidden="true"
              className="inline-block transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </article>
    </Link>
  );
}
