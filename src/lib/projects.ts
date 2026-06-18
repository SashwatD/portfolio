export type Entry = {
  slug: string;
  /** exact title as it appears on the resume */
  title: string;
  /** company / course / context, verbatim */
  org?: string;
  /** exact dates from the resume */
  period: string;
  /** verbatim resume description — do not reframe */
  description: string;
  tags: string[];
  href?: string;
};

/**
 * Source of truth for Work. Content is taken DIRECTLY from the resume — same
 * titles, same wording, same dates. Don't editorialize or re-frame entries here.
 */

export const experience: Entry[] = [
  {
    slug: "jiraaf",
    title: "AI Engineer / Full Stack Developer",
    org: "Jiraaf (Series B Fintech)",
    period: "June 2025 – August 2025",
    description:
      "Architected and deployed an NLP-to-SQL reporting tool using Ollama, enabling the investment team to autonomously generate custom reports directly from live database data with no manual intervention, eliminating query dependency, cutting analyst reporting cycle times, and accelerating overall productivity.",
    tags: ["Ollama", "NLP-to-SQL", "Full-stack", "PostgreSQL"],
  },
  {
    slug: "grant-thornton",
    title: "Summer Trainee – Business Services",
    org: "Grant Thornton India LLP",
    period: "June 2024 – August 2024",
    description:
      "Developed custom GUI automation tools in Python to streamline internal file handling workflows, significantly improving operational efficiency, cutting end-to-end processing turnaround by ~40%, and enabling consistently faster deliverable completion across all business services team client engagements.",
    tags: ["Python", "Pandas", "Automation"],
  },
];

export const projects: Entry[] = [
  {
    slug: "media-bias-equities",
    title: "Quantifying the Effects of Media Bias on the Equities Market (S&P 500)",
    org: "Research under Prof. Anirban Sen",
    period: "March 2026 – Present",
    description:
      "Conducting research under Professor Anirban Sen, utilizing MediaCloud and GDELT to systematically fetch and analyze over 5 million newspaper articles, applying FinBERT sentiment scoring and econometric regression analysis to quantify the effects of COVID-19 media narratives on S&P 500 equity price movements.",
    tags: ["FinBERT", "GDELT", "VAR", "Granger causality"],
  },
  {
    slug: "indian-securities-dashboard",
    title: "Indian Securities Market: Empirical Dashboard",
    org: "DSM Course Project",
    period: "Jan 2025 – Apr 2025",
    description:
      "Processed the 2025 SEBI Household Survey (N=109,430) via a rigorous ETL pipeline into a fully normalized 16-table PostgreSQL relational schema, enabling optimized cross-dimensional querying across all behavioral, geographic, and socioeconomic feature spaces for empirical analysis of household securities market.",
    tags: ["ETL", "PostgreSQL", "Gradient Boosting", "Next.js"],
  },
  {
    slug: "credit-risk-portfolio",
    title:
      "Applied Machine Learning & Quantitative Modeling (Credit Risk & Equity Research)",
    period: "Sep 2024 – Jan 2025",
    description:
      "Developed a feed-forward neural network using Keras to evaluate borrower risk patterns, benchmarked against baseline logistic regression with AUC-ROC curves and confusion matrices, substantially improving credit risk classification accuracy across all assessed borrower segments, risk tiers, and loan categories.",
    tags: ["Keras", "Monte Carlo", "Sharpe ratio", "Portfolio theory"],
  },
];
