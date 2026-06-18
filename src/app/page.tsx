import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { ProjectCard } from "@/components/project-card";
import { currentProjects, pastProjects } from "@/lib/projects";

const stack = [
  "Python",
  "TypeScript",
  "Next.js",
  "PostgreSQL",
  "Pandas",
  "ML / Econometrics",
];

export default function Home() {
  const featured = [...currentProjects, ...pastProjects].slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-6">
      {/* Hero */}
      <section className="pt-20 pb-16 sm:pt-28 sm:pb-20">
        <FadeIn>
          <p className="eyebrow">CS + Economics · Ashoka University</p>
          <h1 className="display display-hero mt-6">
            Building software.
            <br />
            <span className="text-accent">Reading markets.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-ink-2">
            I work at the seam of engineering and finance — shipping data and ML
            systems, and writing investment memos on the companies worth
            understanding.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link
              href="/writing"
              className="group inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2.5 text-bg transition-colors hover:bg-accent"
            >
              Read the memos
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link href="/work" className="link-underline text-ink-2 hover:text-ink">
              See the work
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Stack strip */}
      <FadeIn delay={0.15}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-y py-4">
          <span className="eyebrow mr-1">// Stack</span>
          {stack.map((tech, i) => (
            <span key={tech} className="mono text-xs text-muted">
              {tech}
              {i < stack.length - 1 && (
                <span className="ml-3 text-line" aria-hidden>
                  /
                </span>
              )}
            </span>
          ))}
        </div>
      </FadeIn>

      {/* Currently */}
      <section className="py-14">
        <FadeIn>
          <h2 className="eyebrow">// Currently</h2>
          <ul className="mt-5 space-y-3 text-[1.02rem] text-ink-2">
            <li className="flex gap-3">
              <span className="mono text-accent">→</span> Researching how media
              sentiment moves the S&amp;P 500
            </li>
            <li className="flex gap-3">
              <span className="mono text-accent">→</span> Sitting CFA Level&nbsp;I,
              and writing investment memos
            </li>
            <li className="flex gap-3">
              <span className="mono text-accent">→</span> Looking for a
              venture-capital internship
            </li>
          </ul>
        </FadeIn>
      </section>

      {/* Selected work */}
      <section className="pb-8">
        <FadeIn>
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="eyebrow">// Selected work</h2>
            <Link
              href="/work"
              className="link-underline text-sm text-muted hover:text-ink"
            >
              All work →
            </Link>
          </div>
        </FadeIn>
        <div className="mt-4">
          {featured.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} index={i} />
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
