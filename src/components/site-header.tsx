import Link from "next/link";

const nav = [
  { href: "/work", label: "Work", index: "01" },
  { href: "/writing", label: "Writing", index: "02" },
  { href: "/about", label: "About", index: "03" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-bg/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="display text-lg tracking-tight hover:text-accent transition-colors"
        >
          SD<span className="text-accent">.</span>
        </Link>
        <nav className="flex items-center gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 text-sm text-muted hover:text-ink transition-colors"
            >
              <span className="mono text-[0.65rem] text-accent/70 group-hover:text-accent">
                {item.index}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
