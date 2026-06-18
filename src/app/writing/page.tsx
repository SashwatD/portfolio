import type { Metadata } from "next";
import { FadeIn } from "@/components/fade-in";
import { publishedMemos } from "@/lib/memos";

export const metadata: Metadata = {
  title: "Writing — Sashwat Dhanuka",
  description: "Investment memos and technical teardowns.",
};

export default function WritingPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      <FadeIn>
        <p className="eyebrow">// Writing</p>
        <h1 className="display mt-4 text-4xl tracking-tight sm:text-5xl">
          Memos &amp; teardowns.
        </h1>
        <p className="mt-5 max-w-xl text-ink-2">
          Companies taken apart the way an analyst would — market, product,
          moat, risks — with an explicit call at the end.
        </p>
      </FadeIn>

      <section className="mt-14">
        {publishedMemos.length === 0 ? (
          <FadeIn>
            <div className="border-t py-12">
              <p className="mono text-xs text-accent">// in progress</p>
              <p className="display mt-3 text-2xl tracking-tight">
                First memo is on the way.
              </p>
              <p className="mt-3 max-w-md text-[0.97rem] text-ink-2">
                I&apos;m drafting an opening teardown now. Check back shortly — or
                reach out and I&apos;ll send it to you directly.
              </p>
            </div>
          </FadeIn>
        ) : (
          <div>
            {publishedMemos.map((memo, i) => (
              <FadeIn key={memo.slug} delay={i * 0.06}>
                <a
                  href={memo.href ?? "#"}
                  className="group grid grid-cols-[auto_1fr] gap-x-5 border-t py-8 transition-colors hover:bg-surface"
                >
                  <span className="mono pt-1 text-xs text-accent/60 group-hover:text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="display text-xl tracking-tight group-hover:text-accent transition-colors sm:text-2xl">
                        {memo.title}
                      </h2>
                      <span className="mono shrink-0 text-[0.7rem] uppercase tracking-wider text-muted">
                        {memo.date}
                      </span>
                    </div>
                    <p className="mt-2 max-w-xl text-[0.97rem] text-ink-2">
                      {memo.dek}
                    </p>
                    <p className="mono mt-3 text-[0.68rem] uppercase tracking-wider text-muted">
                      {memo.readingTime} read
                    </p>
                  </div>
                </a>
              </FadeIn>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
