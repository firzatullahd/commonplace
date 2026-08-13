type ArticleMetaProps = {
  category?: string;
  date?: string;
  readTime?: string;
};

export function ArticleMeta({ category, date, readTime }: ArticleMetaProps) {
  return (
    <div className="flex flex-wrap gap-2 font-mono text-xs tracking-[0.04em] text-text-muted">
      {category ? <span className="text-accent">{category}</span> : null}
      {date ? (
        <>
          <span>·</span>
          <span>{date}</span>
        </>
      ) : null}
      {readTime ? (
        <>
          <span>·</span>
          <span>{readTime}</span>
        </>
      ) : null}
    </div>
  );
}
