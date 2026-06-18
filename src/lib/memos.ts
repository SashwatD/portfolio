export type Memo = {
  slug: string;
  title: string;
  /** the one-line investment call / thesis */
  dek: string;
  date: string;
  readingTime: string;
  published: boolean;
  href?: string;
};

/**
 * Investment memos & teardowns. This is the centerpiece of the site for a VC
 * audience — judgement on display. Start with drafts (published: false) and
 * flip them on as they go live. Later these can move to MDX files or Supabase.
 */
export const memos: Memo[] = [
  {
    slug: "first-memo-coming",
    title: "First memo in progress",
    dek: "A technical teardown of a company worth understanding — published soon.",
    date: "2026",
    readingTime: "—",
    published: false,
  },
];

export const publishedMemos = memos.filter((m) => m.published);
