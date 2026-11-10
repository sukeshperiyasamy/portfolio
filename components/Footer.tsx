import type { Site } from "@/lib/site";

type FooterProps = Pick<Site, "name" | "email" | "links"> & {
  labels: { email: string; linkedin: string; github: string; nav: string };
};

export function Footer({ name, email, links, labels }: FooterProps) {
  const items = [
    { label: labels.email, href: `mailto:${email}`, external: false },
    { label: labels.linkedin, href: links.linkedin, external: true },
    { label: labels.github, href: links.github, external: true },
  ];

  return (
    <footer className="border-t border-border print:hidden">
      <div className="mx-auto flex max-w-grid flex-col gap-4 px-5 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>&copy; {name}</p>
        <nav aria-label={labels.nav}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-accent hover:underline md:min-h-0"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
