import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { ProjectCard } from "@/components/project-card";
import { experience, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work — Sashwat Dhanuka",
  description: "Experience and projects across software, data, and finance.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <FadeIn>
        <p className="eyebrow">// Work</p>
        <h1 className="display mt-4 text-4xl tracking-tight sm:text-5xl">
          Experience &amp; projects.
        </h1>
      </FadeIn>

      <section className="mt-14">
        <FadeIn>
          <h2 className="eyebrow mb-2">// Experience</h2>
        </FadeIn>
        <div>
          {experience.map((entry, i) => (
            <FadeIn key={entry.slug} delay={i * 0.06}>
              <ProjectCard entry={entry} index={i} />
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <FadeIn>
          <h2 className="eyebrow mb-2">// Projects</h2>
        </FadeIn>
        <div>
          {projects.map((entry, i) => (
            <FadeIn key={entry.slug} delay={i * 0.06}>
              <ProjectCard entry={entry} index={i} />
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
