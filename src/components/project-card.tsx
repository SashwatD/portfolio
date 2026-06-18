import { ArrowUpRight } from "lucide-react";
import type { Entry } from "@/lib/projects";

export function ProjectCard({
  entry,
  index,
}: {
  entry: Entry;
  index: number;
}) {
  const Wrapper = entry.href ? "a" : "div";
  return (
    <Wrapper
      {...(entry.href
        ? { href: entry.href, target: "_blank", rel: "noreferrer" }
        : {})}
      className="group grid grid-cols-[auto_1fr] gap-x-5 border-t py-8 transition-colors hover:bg-surface"
    >
      <span className="mono pt-1 text-xs text-accent/60 group-hover:text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="display text-lg leading-snug tracking-tight group-hover:text-accent transition-colors sm:text-xl">
            {entry.title}
            {entry.href && (
              <ArrowUpRight
                size={18}
                className="ml-1 inline -translate-y-0.5 opacity-0 transition group-hover:opacity-100"
              />
            )}
          </h3>
          <span className="mono shrink-0 pt-1 text-[0.7rem] uppercase tracking-wider text-muted">
            {entry.period}
          </span>
        </div>

        {entry.org && (
          <p className="mono mt-1.5 text-[0.7rem] uppercase tracking-wider text-accent-ink">
            {entry.org}
          </p>
        )}

        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
          {entry.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="mono rounded-sm border px-1.5 py-0.5 text-[0.66rem] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}
