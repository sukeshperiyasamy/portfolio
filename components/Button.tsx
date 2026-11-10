import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  /** Set to offer the link target as a file download. */
  download?: boolean;
  /** Set to open a file on this site (such as a PDF) in a new tab. */
  newTab?: boolean;
};

export const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-control border px-5 text-[15px] font-medium transition-colors";

export const buttonVariants = {
  primary: "border-accent bg-accent text-white hover:border-accent-hover hover:bg-accent-hover",
  secondary: "border-border bg-surface text-text hover:border-accent hover:text-accent",
};

/** A link styled as a button. Internal routes use next/link; files, mailto and external URLs use <a>. */
export function Button({
  href,
  children,
  variant = "secondary",
  download = false,
  newTab = false,
}: ButtonProps) {
  const className = `${buttonBase} ${buttonVariants[variant]}`;
  const isRoute = href.startsWith("/") && !download && !newTab;

  if (isRoute) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http") || newTab;
  return (
    <a
      href={href}
      className={className}
      download={download || undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
