import { Mail, Linkedin, Github } from "lucide-react";

const links = [
  { href: "mailto:sashwatdhanuka@gmail.com", label: "Email", Icon: Mail },
  { href: "https://www.linkedin.com/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://github.com/SashwatD", label: "GitHub", Icon: Github },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <p className="eyebrow">// Let&apos;s talk</p>
        <a
          href="mailto:sashwatdhanuka@gmail.com"
          className="display mt-3 inline-block text-2xl tracking-tight hover:text-accent transition-colors sm:text-3xl"
        >
          sashwatdhanuka@gmail.com
        </a>

        <div className="mt-10 flex flex-col gap-4 border-t pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-xs">© {new Date().getFullYear()} Sashwat Dhanuka</p>
          <div className="flex items-center gap-5">
            {links.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-1.5 hover:text-ink transition-colors"
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
              >
                <Icon size={15} strokeWidth={1.75} />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
