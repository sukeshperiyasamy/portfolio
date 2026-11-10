"use client";

import Link from "next/link";
import { useState } from "react";
import type { CommonLabels, NavItem } from "@/lib/site";

type HeaderProps = {
  name: string;
  nav: NavItem[];
  labels: Pick<CommonLabels, "menu" | "close" | "mainNav" | "mobileNav">;
};

export function Header({ name, nav, labels }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-border bg-bg print:hidden">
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
                <Link
                  href={item.href}
                  className="text-[15px] text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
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
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex h-11 items-center text-text hover:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
