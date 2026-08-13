import Link from "next/link";
import { ArticleMeta } from "./ArticleMeta";

type ArticleCardProps = {
  href: string;
  category: string;
  readTime: string;
  title: string;
  excerpt?: string;
};

export function ArticleCard({ href, category, readTime, title, excerpt }: ArticleCardProps) {
  return (
    <Link href={href} className="block py-4 text-text-primary no-underline">
      <ArticleMeta category={category} readTime={readTime} />
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="m-0 mt-[6px] font-sans text-lg font-semibold">{title}</h3>
      </div>
      {excerpt ? (
        <p className="m-0 mt-[6px] font-sans text-sm text-text-secondary">{excerpt}</p>
      ) : null}
    </Link>
  );
}
