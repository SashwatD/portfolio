import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { ProjectCard } from "@/components/project-card";
import { currentProjects, pastProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work — Sashwat Dhanuka",
  description: "Selected projects across data, ML, and quantitative finance.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <FadeIn>
        <p className="eyebrow">// Work</p>
        <h1 className="display mt-4 text-4xl tracking-tight sm:text-5xl">
          Things I&apos;ve built.
        </h1>
        <p className="mt-5 max-w-xl text-ink-2">
          A curated set — chosen to show range across engineering, data, and
          finance rather than to list everything. Each is framed by what it set
          out to prove.
        </p>
      </FadeIn>

      <section className="mt-14">
        <FadeIn>
          <h2 className="eyebrow mb-2">// Current</h2>
        </FadeIn>
        <div>
          {currentProjects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} index={i} />
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <FadeIn>
          <h2 className="eyebrow mb-2">// Earlier</h2>
        </FadeIn>
        <div>
          {pastProjects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} index={currentProjects.length + i} />
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
