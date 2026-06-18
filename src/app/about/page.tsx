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
          Engineer, learning to invest.
        </h1>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="mt-8 space-y-5 text-[1.05rem] leading-7 text-ink-2">
          <p>
            I&apos;m a Computer Science and Entrepreneurial Leadership student at
            Ashoka University, with a minor in Economics. My work sits where
            engineering meets finance — I like building the system and
            understanding the market it serves.
          </p>
          <p>
            That&apos;s taken a few forms: an NLP-to-SQL reporting engine for a
            Series-B fintech, econometric research on how media sentiment moves
            equity markets, and machine-learning models for credit risk and
            portfolio construction. The common thread is using technical depth to
            answer questions that actually matter to investors.
          </p>
          <p>
            Right now I&apos;m sitting CFA Level&nbsp;I, writing investment memos,
            and looking for a way into venture capital — where a technical eye for
            how startups are actually built is, I think, an underrated edge.
          </p>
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
