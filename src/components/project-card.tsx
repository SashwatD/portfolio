import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const Wrapper = project.href ? "a" : "div";
  return (
    <Wrapper
      {...(project.href
        ? { href: project.href, target: "_blank", rel: "noreferrer" }
        : {})}
      className="group grid grid-cols-[auto_1fr] gap-x-5 border-t py-8 transition-colors hover:bg-surface"
    >
      <span className="mono pt-1 text-xs text-accent/60 group-hover:text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="display text-xl leading-tight tracking-tight group-hover:text-accent transition-colors sm:text-2xl">
            {project.title}
            {project.href && (
              <ArrowUpRight
                size={18}
                className="ml-1 inline -translate-y-0.5 opacity-0 transition group-hover:opacity-100"
              />
            )}
          </h3>
          <span className="mono shrink-0 pt-1 text-[0.7rem] uppercase tracking-wider text-muted">
            {project.period}
          </span>
        </div>

        <p className="mt-2 max-w-xl text-[0.97rem] text-ink-2">{project.thesis}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mono text-[0.68rem] uppercase tracking-wider text-accent-ink">
            {project.context}
          </span>
          {project.tags.map((tag) => (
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
