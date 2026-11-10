type SectionProps = {
  id: string;
  title: string;
  kicker?: string;
  /** Optional link or button shown beside the title. */
  action?: React.ReactNode;
  /** "prose" keeps text at reading width; "grid" allows the wider layout. */
  width?: "prose" | "grid";
  children: React.ReactNode;
};

export function Section({ id, title, kicker, action, width = "grid", children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section aria-labelledby={headingId} className="border-t border-border">
      <div
        className={`mx-auto px-5 py-16 md:px-8 md:py-24 ${width === "prose" ? "max-w-prose" : "max-w-grid"}`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div>
            {kicker ? <p className="mb-2 text-sm text-muted">{kicker}</p> : null}
            <h2 id={headingId}>{title}</h2>
          </div>
          {action}
        </div>
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}
