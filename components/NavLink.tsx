"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  /** Classes used on every link. */
  className: string;
  /** Extra classes for the link of the page being viewed. */
  activeClassName: string;
  inactiveClassName: string;
  onClick?: () => void;
};

/** A navigation link that marks itself as the current page. Render it inside <Suspense>. */
export function NavLink({
  href,
  children,
  className,
  activeClassName,
  inactiveClassName,
  onClick,
}: NavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? activeClassName : inactiveClassName}`}
    >
      {children}
    </Link>
  );
}
