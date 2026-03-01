import { ArrowUpRight } from "lucide-react";

export function ProjectCard({
  title,
  desc,
  tags,
  href,
}: {
  title: string;
  desc: string;
  tags: string[];
  href?: string;
}) {
  return (
    <div className="project-card">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold tracking-tight text-white/95">
          {title}
        </h3>

        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-neutral-200 hover:bg-white/10"
            aria-label={`Abrir ${title}`}
            title="Abrir"
          >
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>

      <p className="mt-2 text-sm text-neutral-300">{desc}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}