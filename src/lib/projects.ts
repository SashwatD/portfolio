export type Project = {
  slug: string;
  title: string;
  /** one-line thesis or outcome — what it proves, not just what it is */
  thesis: string;
  period: string;
  /** "current" surfaces it in the active-work section */
  status: "current" | "past";
  context: string;
  tags: string[];
  href?: string;
};

/**
 * Curated, not comprehensive. Each entry is framed as an outcome / thesis,
 * ordered to tell one story: a technical builder who thinks like an investor.
 * Edit freely — this is the single source of truth for the Work page.
 */
export const projects: Project[] = [
  {
    slug: "media-bias-equities",
    title: "Quantifying Media Bias on the S&P 500",
    thesis:
      "Does the tone of the news causally move equity prices — or just track them? Building the evidence.",
    period: "2026 — present",
    status: "current",
    context: "Research under Prof. Anirban Sen",
    tags: ["FinBERT", "GDELT", "VAR", "Granger causality", "Econometrics"],
  },
  {
    slug: "jiraaf-nl-to-sql",
    title: "NLP-to-SQL Reporting Engine",
    thesis:
      "Gave a fintech investment team self-serve reports from live data — removing the analyst-to-engineer bottleneck.",
    period: "2025",
    status: "past",
    context: "Jiraaf (Series-B fintech)",
    tags: ["Ollama", "LLMs", "Full-stack", "PostgreSQL"],
  },
  {
    slug: "indian-securities-dashboard",
    title: "Indian Securities Market: Empirical Dashboard",
    thesis:
      "Mined the 2025 SEBI household survey (N=109k) to find that product awareness — not income — is the real barrier to market entry.",
    period: "2025",
    status: "past",
    context: "Course project",
    tags: ["ETL", "PostgreSQL", "Gradient Boosting", "Next.js"],
  },
  {
    slug: "credit-risk-portfolio",
    title: "Credit Risk & Quantitative Portfolio Modeling",
    thesis:
      "Benchmarked a neural net against logistic regression for borrower risk, and built a Monte-Carlo NIFTY-50 efficient frontier.",
    period: "2024 — 2025",
    status: "past",
    context: "Applied ML & quant modeling",
    tags: ["Keras", "Monte Carlo", "Sharpe ratio", "Portfolio theory"],
  },
];

export const currentProjects = projects.filter((p) => p.status === "current");
export const pastProjects = projects.filter((p) => p.status === "past");
