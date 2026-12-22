"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { NavLink } from "@/components/NavLink";
import type { CommonLabels, NavItem } from "@/lib/site";

type HeaderProps = {
  name: string;
  nav: NavItem[];
  labels: Pick<CommonLabels, "menu" | "close" | "mainNav" | "mobileNav">;
};

const desktopLink = "relative flex h-16 items-center text-[15px] transition-colors hover:text-accent";
const desktopActive =
  "text-text after:absolute after:inset-x-0 after:bottom-[-1px] after:h-px after:bg-accent";
const desktopInactive = "text-muted";

const mobileLink = "flex h-11 items-center hover:text-accent";
const mobileActive = "font-medium text-accent";
const mobileInactive = "text-text";

export function Header({ name, nav, labels }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg print:hidden">
      <div className="mx-auto flex h-16 max-w-grid items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-serif text-xl font-medium tracking-tight text-text"
        >
          {name}
        </Link>

        <nav aria-label={labels.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                {/* The current page is only known in the browser for some routes, so a plain link is shown first. */}
                <Suspense
                  fallback={
                    <Link href={item.href} className={`${desktopLink} ${desktopInactive}`}>
                      {item.label}
                    </Link>
                  }
                >
                  <NavLink
                    href={item.href}
                    className={desktopLink}
                    activeClassName={desktopActive}
                    inactiveClassName={desktopInactive}
                  >
                    {item.label}
                  </NavLink>
                </Suspense>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 flex h-11 items-center rounded-control px-3 text-[15px] text-text md:hidden"
        >
          {open ? labels.close : labels.menu}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label={labels.mobileNav}
        hidden={!open}
        className="border-t border-border md:hidden"
      >
        <ul className="mx-auto max-w-grid px-5 py-2">
          {nav.map((item) => (
            <li key={item.href}>
              <Suspense
                fallback={
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`${mobileLink} ${mobileInactive}`}
                  >
                    {item.label}
                  </Link>
                }
              >
                <NavLink
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={mobileLink}
                  activeClassName={mobileActive}
                  inactiveClassName={mobileInactive}
                >
                  {item.label}
                </NavLink>
              </Suspense>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
