import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";

export const metadata: Metadata = {
  title: "About — Sashwat Dhanuka",
  description:
    "CS + finance builder at Ashoka University, working toward venture capital.",
};

const facts = [
  { label: "Studying", value: "B.Sc Computer Science, Ashoka University · CFA Level I" },
  { label: "Tools", value: "Python · TypeScript · Next.js · ML / econometrics" },
  { label: "Interests", value: "Fintech · applied AI · markets · venture" },
  { label: "Elsewhere", value: "GS Possibilities finalist · ACM Ashoka, founding president" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <FadeIn>
        <p className="eyebrow">// About</p>
        <h1 className="display mt-4 text-4xl tracking-tight sm:text-5xl">
          Sashwat Dhanuka
        </h1>
        <p className="mt-4 text-ink-2">
          B.Sc Computer Science and Entrepreneurial Leadership, with a Minor in
          Economics — Ashoka University.
        </p>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="mt-8 space-y-5 text-[1.05rem] leading-7 text-ink-2">
          <p>
            I work across software and data — full-stack development, machine
            learning, and quantitative finance. My projects so far span an
            NLP-to-SQL reporting tool for a Series-B fintech, econometric research
            on media sentiment and equity markets, and machine-learning models for
            credit risk and portfolio construction.
          </p>
          <p>
            I&apos;m currently sitting CFA Level&nbsp;I and looking for a way into
            venture capital.
          </p>
          {/* This bio is a starting point — rewrite it in your own voice. */}
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border bg-line sm:grid-cols-2">
          {facts.map((f) => (
            <div key={f.label} className="bg-bg p-5">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-1.5 text-[0.95rem] text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </FadeIn>
    </div>
  );
}
