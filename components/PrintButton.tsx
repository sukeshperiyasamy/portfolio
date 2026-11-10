"use client";

import { buttonBase, buttonVariants } from "@/components/Button";

/** Opens the browser print dialog, where the visitor can also save a PDF. */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`${buttonBase} ${buttonVariants.secondary} print:hidden`}
    >
      {label}
    </button>
  );
}
