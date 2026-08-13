import Link from "next/link";

type ProjectCardProps = {
  href: string;
  index: string;
  title: string;
  description: string;
  stats?: string[];
};

export function ProjectCard({ href, index, title, description, stats = [] }: ProjectCardProps) {
  return (
    <Link
      href={href}
      className="block rounded-md border border-border p-8 text-text-primary no-underline transition-[transform,box-shadow] duration-[var(--transition-default)] ease-[var(--ease-standard)] hover:-translate-y-0.5 hover:shadow-elevated"
    >
      <div className="mb-[10px] font-mono text-xs tracking-[0.06em] text-accent">
        PROJECT / {index}
      </div>
      <h3 className="m-0 mb-2 font-sans text-2xl font-bold">{title}</h3>
      <p className="m-0 mb-4 font-sans text-base leading-body text-text-secondary">
        {description}
      </p>
      {stats.length > 0 ? (
        <div className="mb-4 flex flex-wrap gap-4">
          {stats.map((s) => (
            <span key={s} className="font-mono text-xs text-text-muted">
              {s}
            </span>
          ))}
        </div>
      ) : null}
      <span className="font-sans text-sm text-accent">Read case study →</span>
    </Link>
  );
}
